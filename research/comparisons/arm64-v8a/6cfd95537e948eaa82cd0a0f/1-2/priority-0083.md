# v16.0.4 → v16.1.0 · 最優先の変更候補 (83)

[一覧の目次](README.md)

<a id="compare-0c1dae2932b3e69c62b048aec57d2048"></a>

### [`00c2fab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fab8.md) → [`00c333f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333f4.md) _ZNSt6__ndk118__time_get_storageIcE9__analyzeEcRKNS_5ctypeIcEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c60000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60000.md) · 呼出先 3件 [`00c300a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c300a0.md) [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md) [`00c5f990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f990.md)
- 新版 呼出元 1件 [`00c63920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63920.md) · 呼出先 3件 [`00c339dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c339dc.md) [`00c5d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d250.md) [`00c632b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c632b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.91% / 新版 98.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c33424",
      "incomplete_value": true,
      "site": "00c3343c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:410:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2fae8",
      "incomplete_value": true,
      "site": "00c2fb00",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:760:8"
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
      "definition_site": "00c33440",
      "incomplete_value": true,
      "site": "00c33454",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:920:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2fb04",
      "incomplete_value": true,
      "site": "00c2fb18",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:c70:8"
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
      "00c33424",
      "READ",
      [
        "storage",
        "002c2760",
        null,
        null
      ]
    ],
    [
      "00c33440",
      "READ",
      [
        "storage",
        "002c2c70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c33424",
      "READ",
      [
        "storage",
        "002c3410",
        null,
        null
      ]
    ],
    [
      "00c33440",
      "READ",
      [
        "storage",
        "002c3920",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2fadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fab8.md#insn-00c2fadc) · [`00c2fae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fab8.md#insn-00c2fae8) · [`00c2faec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2fab8.md#insn-00c2faec)
- 新版 [`00c33418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333f4.md#insn-00c33418) · [`00c33424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333f4.md#insn-00c33424) · [`00c33428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c333f4.md#insn-00c33428)

~~~diff
- 00c2fadc ["COPY", "register:4048:8", ["const:2c2000:8"]]
+ 00c33418 ["COPY", "register:4048:8", ["const:2c3000:8"]]
- 00c2fadc bytes 89b4fff0
+ 00c33418 bytes 89b4ff90
- 00c2fae8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:760:8"]]
- 00c2fae8 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 00c2fae8 ["COPY", "register:5010:8", ["const:0:8"]]
- 00c2fae8 ["COPY", "register:5018:8", ["const:0:8"]]
+ 00c33424 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:410:8"]]
+ 00c33424 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
+ 00c33424 ["COPY", "register:5010:8", ["const:0:8"]]
+ 00c33424 ["COPY", "register:5018:8", ["const:0:8"]]
- 00c2fae8 bytes 20d9c13d
+ 00c33424 bytes 2005c13d
- 00c2faec ["COPY", "register:4048:8", ["const:2c2000:8"]]
+ 00c33428 ["COPY", "register:4048:8", ["const:2c3000:8"]]
- 00c2faec bytes 89b4fff0
+ 00c33428 bytes 89b4ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1387317a8912d88aba1f7993697b5225"></a>

### [`00c303b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c303b0.md) → [`00c33cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33cec.md) _ZNSt6__ndk118__time_get_storageIwE9__analyzeEcRKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c60010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60010.md) · 呼出先 8件 [`00c31a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31a58.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 1件 [`00c63930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63930.md) · 呼出先 8件 [`00c35394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35394.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 99.65% / 新版 99.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c33d1c",
      "incomplete_value": true,
      "site": "00c33d64",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:410:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c303e0",
      "incomplete_value": true,
      "site": "00c30428",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:760:8"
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
      "definition_site": "00c33d28",
      "incomplete_value": true,
      "site": "00c33d64",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:920:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c303ec",
      "incomplete_value": true,
      "site": "00c30428",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:c70:8"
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
      "definition_site": "00c35340",
      "incomplete_value": false,
      "site": "00c35344",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c31a04",
      "incomplete_value": false,
      "site": "00c31a08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 55,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c33d1c",
      "READ",
      [
        "storage",
        "002c2760",
        null,
        null
      ]
    ],
    [
      "00c33d28",
      "READ",
      [
        "storage",
        "002c2c70",
        null,
        null
      ]
    ],
    [
      "00c35340",
      "PARAM",
      [
        "storage",
        "0029fdd8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c33d1c",
      "READ",
      [
        "storage",
        "002c3410",
        null,
        null
      ]
    ],
    [
      "00c33d28",
      "READ",
      [
        "storage",
        "002c3920",
        null,
        null
      ]
    ],
    [
      "00c35340",
      "PARAM",
      [
        "storage",
        "002a0a58",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c31a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c303b0.md#insn-00c31a08) · [`00c303d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c303b0.md#insn-00c303d8) · [`00c303e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c30/00c303b0.md#insn-00c303e0)
- 新版 [`00c35344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33cec.md#insn-00c35344) · [`00c33d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33cec.md#insn-00c33d14) · [`00c33d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33cec.md#insn-00c33d1c)

~~~diff
- 00c31a08 ["INT_ADD", "register:40f0:8", ["const:c31a08:8", "const:4:8"]]
- 00c31a08 ["CALL", null, ["callee:00c62c00:8"]]
+ 00c35344 ["INT_ADD", "register:40f0:8", ["const:c35344:8", "const:4:8"]]
+ 00c35344 ["CALL", null, ["callee:00c62c00:8"]]
- 00c31a08 bytes 36b60094
+ 00c35344 bytes 2fb60094
- 00c303d8 ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 00c33d14 ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 00c303d8 bytes 88b4ffd0
+ 00c33d14 bytes 88b4ff90
- 00c303e0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:760:8"]]
- 00c303e0 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 00c303e0 ["COPY", "register:5010:8", ["const:0:8"]]
- 00c303e0 ["COPY", "register:5018:8", ["const:0:8"]]
+ 00c33d1c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
+ 00c33d1c ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
+ 00c33d1c ["COPY", "register:5010:8", ["const:0:8"]]
+ 00c33d1c ["COPY", "register:5018:8", ["const:0:8"]]
- 00c303e0 bytes 00d9c13d
+ 00c33d1c bytes 0005c13d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65ccef8fb71225495d594f8dce282b66"></a>

### [`00c31ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md) → [`00c35938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35938.md) _ZNSt6__ndk118__time_get_storageIwE4initERKNS_5ctypeIwEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c60030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60030.md) · 呼出先 8件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md) [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md)
- 新版 呼出元 1件 [`00c63950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63950.md) · 呼出先 8件 [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4f0.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md) [`00c631c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.93% / 新版 98.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c359c0",
      "incomplete_value": false,
      "site": "00c359c8",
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
            "const:4f5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32084",
      "incomplete_value": false,
      "site": "00c3208c",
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
            "const:7f1:8"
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
      "definition_site": "00c35b20",
      "incomplete_value": false,
      "site": "00c35b24",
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
            "const:183:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c321e4",
      "incomplete_value": false,
      "site": "00c321e8",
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
            "const:503:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c35e08",
      "incomplete_value": false,
      "site": "00c35e0c",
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
            "const:ad8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c324cc",
      "incomplete_value": false,
      "site": "00c324d0",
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
            "const:e0d:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c359c0",
      "PARAM",
      [
        "storage",
        "002b27f1",
        null,
        null
      ]
    ],
    [
      "00c35b20",
      "PARAM",
      [
        "storage",
        "002ac503",
        null,
        null
      ]
    ],
    [
      "00c35ca8",
      "PARAM",
      [
        "storage",
        "002af737",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c359c0",
      "PARAM",
      [
        "storage",
        "002b34f5",
        null,
        null
      ]
    ],
    [
      "00c35b20",
      "PARAM",
      [
        "storage",
        "002ad183",
        null,
        null
      ]
    ],
    [
      "00c35ca8",
      "PARAM",
      [
        "storage",
        "002b03ee",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md#insn-00c3208c) · [`00c321e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md#insn-00c321e8) · [`00c324d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md#insn-00c324d0)
- 新版 [`00c359c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35938.md#insn-00c359c8) · [`00c35b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35938.md#insn-00c35b24) · [`00c35e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c35/00c35938.md#insn-00c35e0c)

~~~diff
- 00c3208c ["INT_ADD", "register:40f0:8", ["const:c3208c:8", "const:4:8"]]
- 00c3208c ["CALL", null, ["callee:00c632b0:8"]]
+ 00c359c8 ["INT_ADD", "register:40f0:8", ["const:c359c8:8", "const:4:8"]]
+ 00c359c8 ["CALL", null, ["callee:00c632b0:8"]]
- 00c3208c bytes 41b60094
+ 00c359c8 bytes 3ab60094
- 00c321e8 ["INT_ADD", "register:40f0:8", ["const:c321e8:8", "const:4:8"]]
- 00c321e8 ["CALL", null, ["callee:00c632b0:8"]]
+ 00c35b24 ["INT_ADD", "register:40f0:8", ["const:c35b24:8", "const:4:8"]]
+ 00c35b24 ["CALL", null, ["callee:00c632b0:8"]]
- 00c321e8 bytes eab50094
+ 00c35b24 bytes e3b50094
- 00c324d0 ["INT_ADD", "register:40f0:8", ["const:c324d0:8", "const:4:8"]]
- 00c324d0 ["CALL", null, ["callee:00c632b0:8"]]
+ 00c35e0c ["INT_ADD", "register:40f0:8", ["const:c35e0c:8", "const:4:8"]]
+ 00c35e0c ["CALL", null, ["callee:00c632b0:8"]]
- 00c324d0 bytes 30b50094
+ 00c35e0c bytes 29b50094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-177dd3053c8a14bb2868a8b48fe83688"></a>

### [`00c32a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md) → [`00c363b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c363b0.md) _ZNSt6__ndk118__time_get_storageIcEC1EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcf0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c60a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a90.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c63610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63610.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c363f8",
      "incomplete_value": false,
      "site": "00c363fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32abc",
      "incomplete_value": false,
      "site": "00c32ac0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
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
      "definition_site": "00c36418",
      "incomplete_value": true,
      "site": "00c3641c",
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
      "definition_site": "00c32adc",
      "incomplete_value": true,
      "site": "00c32ae0",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36430",
      "incomplete_value": true,
      "site": "00c36434",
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
      "definition_site": "00c32af4",
      "incomplete_value": true,
      "site": "00c32af8",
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
      "00c363fc",
      "DATA",
      [
        "storage",
        "00c96fd0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36410",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c3641c",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c363fc",
      "DATA",
      [
        "storage",
        "00c9acf0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36410",
      "READ",
      [
        "storage",
        "00ca0e20",
        null,
        "pointer"
      ]
    ],
    [
      "00c3641c",
      "DATA",
      [
        "storage",
        "00c98820",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md#insn-00c32a94) · [`00c32aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md#insn-00c32aa4) · [`00c32ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md#insn-00c32ab4)
- 新版 [`00c363d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c363b0.md#insn-00c363d0) · [`00c363e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c363b0.md#insn-00c363e0) · [`00c363f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c363b0.md#insn-00c363f0)

~~~diff
- 00c32a94 ["INT_ADD", "register:40f0:8", ["const:c32a94:8", "const:4:8"]]
- 00c32a94 ["CALL", null, ["callee:00c638f0:8"]]
+ 00c363d0 ["INT_ADD", "register:40f0:8", ["const:c363d0:8", "const:4:8"]]
+ 00c363d0 ["CALL", null, ["callee:00c638f0:8"]]
- 00c32a94 bytes 4fb50094
+ 00c363d0 bytes 48b50094
- 00c32aa4 ["INT_ADD", "register:40f0:8", ["const:c32aa4:8", "const:4:8"]]
- 00c32aa4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c363e0 ["INT_ADD", "register:40f0:8", ["const:c363e0:8", "const:4:8"]]
+ 00c363e0 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c32aa4 bytes 479a0094
+ 00c363e0 bytes 409a0094
- 00c32ab4 ["INT_ADD", "register:40f0:8", ["const:c32ab4:8", "const:4:8"]]
- 00c32ab4 ["CALL", null, ["callee:00c63610:8"]]
+ 00c363f0 ["INT_ADD", "register:40f0:8", ["const:c363f0:8", "const:4:8"]]
+ 00c363f0 ["CALL", null, ["callee:00c63610:8"]]
- 00c32ab4 bytes 8fb40094
+ 00c363f0 bytes 88b40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5745df121b7776942b7881e12e74ffa1"></a>

### [`00c32d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md) → [`00c36690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36690.md) _ZNSt6__ndk112ctype_bynameIcED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5fd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd10.md) [`00c60040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60040.md) · 呼出先 3件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 2件 [`00c63630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63630.md) [`00c63960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63960.md) · 呼出先 3件 [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c60a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a90.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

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
      "definition_site": "00c366b0",
      "incomplete_value": true,
      "site": "00c366b4",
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
      "definition_site": "00c32d74",
      "incomplete_value": true,
      "site": "00c32d78",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c366c8",
      "incomplete_value": true,
      "site": "00c366cc",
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
      "definition_site": "00c32d8c",
      "incomplete_value": true,
      "site": "00c32d90",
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
      "00c366a8",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c366b4",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c366c0",
      "READ",
      [
        "storage",
        "00c9d0f8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c366a8",
      "READ",
      [
        "storage",
        "00ca0e20",
        null,
        "pointer"
      ]
    ],
    [
      "00c366b4",
      "DATA",
      [
        "storage",
        "00c98820",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c366c0",
      "READ",
      [
        "storage",
        "00ca0e18",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md#insn-00c32d64) · [`00c32d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md#insn-00c32d6c) · [`00c32d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md#insn-00c32d7c)
- 新版 [`00c366a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36690.md#insn-00c366a0) · [`00c366a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36690.md#insn-00c366a8) · [`00c366b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36690.md#insn-00c366b8)

~~~diff
- 00c32d64 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c366a0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c32d64 bytes 480300f0
+ 00c366a0 bytes 480300d0
- 00c32d6c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00c32d6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c366a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00c366a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c32d6c bytes 088140f9
+ 00c366a8 bytes 081147f9
- 00c32d7c ["INT_ADD", "register:40f0:8", ["const:c32d7c:8", "const:4:8"]]
- 00c32d7c ["CALL", null, ["callee:00c61e20:8"]]
+ 00c366b8 ["INT_ADD", "register:40f0:8", ["const:c366b8:8", "const:4:8"]]
+ 00c366b8 ["CALL", null, ["callee:00c61e20:8"]]
- 00c32d7c bytes e1ad0094
+ 00c366b8 bytes daad0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f34b98a9828cb458ccf605ed55bcf4a"></a>

### [`00c32dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md) → [`00c366f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c366f8.md) _ZNSt6__ndk118__time_get_storageIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbc0.md) · 呼出先 7件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd00.md)
- 新版 呼出元 1件 [`00c634e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c634e0.md) · 呼出先 7件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c60a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a90.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c63620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63620.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36740",
      "incomplete_value": false,
      "site": "00c36744",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32e04",
      "incomplete_value": false,
      "site": "00c32e08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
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
      "definition_site": "00c36760",
      "incomplete_value": true,
      "site": "00c36764",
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
      "definition_site": "00c32e24",
      "incomplete_value": true,
      "site": "00c32e28",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36778",
      "incomplete_value": true,
      "site": "00c3677c",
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
      "definition_site": "00c32e3c",
      "incomplete_value": true,
      "site": "00c32e40",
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
      "00c36744",
      "DATA",
      [
        "storage",
        "00c96fd0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36758",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c36764",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c36744",
      "DATA",
      [
        "storage",
        "00c9acf0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36758",
      "READ",
      [
        "storage",
        "00ca0e20",
        null,
        "pointer"
      ]
    ],
    [
      "00c36764",
      "DATA",
      [
        "storage",
        "00c98820",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md#insn-00c32ddc) · [`00c32dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md#insn-00c32dec) · [`00c32dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md#insn-00c32dfc)
- 新版 [`00c36718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c366f8.md#insn-00c36718) · [`00c36728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c366f8.md#insn-00c36728) · [`00c36738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c366f8.md#insn-00c36738)

~~~diff
- 00c32ddc ["INT_ADD", "register:40f0:8", ["const:c32ddc:8", "const:4:8"]]
- 00c32ddc ["CALL", null, ["callee:00c63900:8"]]
+ 00c36718 ["INT_ADD", "register:40f0:8", ["const:c36718:8", "const:4:8"]]
+ 00c36718 ["CALL", null, ["callee:00c63900:8"]]
- 00c32ddc bytes 81b40094
+ 00c36718 bytes 7ab40094
- 00c32dec ["INT_ADD", "register:40f0:8", ["const:c32dec:8", "const:4:8"]]
- 00c32dec ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c36728 ["INT_ADD", "register:40f0:8", ["const:c36728:8", "const:4:8"]]
+ 00c36728 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c32dec bytes 75990094
+ 00c36728 bytes 6e990094
- 00c32dfc ["INT_ADD", "register:40f0:8", ["const:c32dfc:8", "const:4:8"]]
- 00c32dfc ["CALL", null, ["callee:00c63620:8"]]
+ 00c36738 ["INT_ADD", "register:40f0:8", ["const:c36738:8", "const:4:8"]]
+ 00c36738 ["CALL", null, ["callee:00c63620:8"]]
- 00c32dfc bytes c1b30094
+ 00c36738 bytes bab30094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3bc82273613fb0e62c00783fda6cb69"></a>

### [`00c3309c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md) → [`00c369d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c369d8.md) _ZNSt6__ndk118__time_get_storageIwEC1EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd20.md) [`00c5fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd30.md) [`00c5ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffd0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c63640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63640.md) [`00c63650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63650.md) [`00c638f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36a20",
      "incomplete_value": false,
      "site": "00c36a24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c330e4",
      "incomplete_value": false,
      "site": "00c330e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c97000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "definition_site": "00c36a40",
      "incomplete_value": true,
      "site": "00c36a44",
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
      "definition_site": "00c33104",
      "incomplete_value": true,
      "site": "00c33108",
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
      "00c36a24",
      "DATA",
      [
        "storage",
        "00c97050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36a38",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c36a44",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c36a24",
      "DATA",
      [
        "storage",
        "00c9ad70",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36a38",
      "READ",
      [
        "storage",
        "00ca0e28",
        null,
        "pointer"
      ]
    ],
    [
      "00c36a44",
      "DATA",
      [
        "storage",
        "00c98888",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c330bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md#insn-00c330bc) · [`00c330cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md#insn-00c330cc) · [`00c330dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md#insn-00c330dc)
- 新版 [`00c369f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c369d8.md#insn-00c369f8) · [`00c36a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c369d8.md#insn-00c36a08) · [`00c36a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c369d8.md#insn-00c36a18)

~~~diff
- 00c330bc ["INT_ADD", "register:40f0:8", ["const:c330bc:8", "const:4:8"]]
- 00c330bc ["CALL", null, ["callee:00c638f0:8"]]
+ 00c369f8 ["INT_ADD", "register:40f0:8", ["const:c369f8:8", "const:4:8"]]
+ 00c369f8 ["CALL", null, ["callee:00c638f0:8"]]
- 00c330bc bytes c5b30094
+ 00c369f8 bytes beb30094
- 00c330cc ["INT_ADD", "register:40f0:8", ["const:c330cc:8", "const:4:8"]]
- 00c330cc ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c36a08 ["INT_ADD", "register:40f0:8", ["const:c36a08:8", "const:4:8"]]
+ 00c36a08 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c330cc bytes bd980094
+ 00c36a08 bytes b6980094
- 00c330dc ["INT_ADD", "register:40f0:8", ["const:c330dc:8", "const:4:8"]]
- 00c330dc ["CALL", null, ["callee:00c63640:8"]]
+ 00c36a18 ["INT_ADD", "register:40f0:8", ["const:c36a18:8", "const:4:8"]]
+ 00c36a18 ["CALL", null, ["callee:00c63640:8"]]
- 00c330dc bytes 11b30094
+ 00c36a18 bytes 0ab30094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17940434cedc7b99a98eb33053aabfbc"></a>

### [`00c3339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md) → [`00c36cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36cd8.md) _ZNSt6__ndk118__time_get_storageIwEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbd0.md) · 呼出先 6件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd30.md) [`00c5fd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd40.md) [`00c5ffe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffe0.md)
- 新版 呼出元 1件 [`00c634f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c634f0.md) · 呼出先 6件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c63650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63650.md) [`00c63660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63660.md) [`00c63900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63900.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36d20",
      "incomplete_value": false,
      "site": "00c36d24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c333e4",
      "incomplete_value": false,
      "site": "00c333e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c97000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "definition_site": "00c36d40",
      "incomplete_value": true,
      "site": "00c36d44",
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
      "definition_site": "00c33404",
      "incomplete_value": true,
      "site": "00c33408",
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
      "00c36d24",
      "DATA",
      [
        "storage",
        "00c97050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36d38",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c36d44",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c36d24",
      "DATA",
      [
        "storage",
        "00c9ad70",
        null,
        "undefined *"
      ]
    ],
    [
      "00c36d38",
      "READ",
      [
        "storage",
        "00ca0e28",
        null,
        "pointer"
      ]
    ],
    [
      "00c36d44",
      "DATA",
      [
        "storage",
        "00c98888",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c333bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md#insn-00c333bc) · [`00c333cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md#insn-00c333cc) · [`00c333dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md#insn-00c333dc)
- 新版 [`00c36cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36cd8.md#insn-00c36cf8) · [`00c36d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36cd8.md#insn-00c36d08) · [`00c36d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c36/00c36cd8.md#insn-00c36d18)

~~~diff
- 00c333bc ["INT_ADD", "register:40f0:8", ["const:c333bc:8", "const:4:8"]]
- 00c333bc ["CALL", null, ["callee:00c63900:8"]]
+ 00c36cf8 ["INT_ADD", "register:40f0:8", ["const:c36cf8:8", "const:4:8"]]
+ 00c36cf8 ["CALL", null, ["callee:00c63900:8"]]
- 00c333bc bytes 09b30094
+ 00c36cf8 bytes 02b30094
- 00c333cc ["INT_ADD", "register:40f0:8", ["const:c333cc:8", "const:4:8"]]
- 00c333cc ["CALL", null, ["callee:00c5cce0:8"]]
+ 00c36d08 ["INT_ADD", "register:40f0:8", ["const:c36d08:8", "const:4:8"]]
+ 00c36d08 ["CALL", null, ["callee:00c5cce0:8"]]
- 00c333cc bytes fd970094
+ 00c36d08 bytes f6970094
- 00c333dc ["INT_ADD", "register:40f0:8", ["const:c333dc:8", "const:4:8"]]
- 00c333dc ["CALL", null, ["callee:00c63660:8"]]
+ 00c36d18 ["INT_ADD", "register:40f0:8", ["const:c36d18:8", "const:4:8"]]
+ 00c36d18 ["CALL", null, ["callee:00c63660:8"]]
- 00c333dc bytes 59b20094
+ 00c36d18 bytes 52b20094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdf5d63d2d2629551092462c9308f957"></a>

### [`00c33c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md) → [`00c3758c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c3758c.md) _ZNSt6__ndk110__time_putC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbe0.md) · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 1件 [`00c63500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63500.md) · 呼出先 5件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.44% / 新版 97.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c375e4",
      "incomplete_value": false,
      "site": "00c375f4",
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
            "const:4f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33ca8",
      "incomplete_value": false,
      "site": "00c33cb8",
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
            "const:7f4:8"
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
      "00c375e4",
      "PARAM",
      [
        "storage",
        "002b27f4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c375e4",
      "PARAM",
      [
        "storage",
        "002b34f8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c33cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md#insn-00c33cb8) · [`00c33c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md#insn-00c33c84) · [`00c33ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md#insn-00c33ca4)
- 新版 [`00c375f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c3758c.md#insn-00c375f4) · [`00c375c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c3758c.md#insn-00c375c0) · [`00c375e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c3758c.md#insn-00c375e0)

~~~diff
- 00c33cb8 ["INT_ADD", "register:40f0:8", ["const:c33cb8:8", "const:4:8"]]
- 00c33cb8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00c375f4 ["INT_ADD", "register:40f0:8", ["const:c375f4:8", "const:4:8"]]
+ 00c375f4 ["CALL", null, ["callee:00c5cd00:8"]]
- 00c33cb8 bytes ca950094
+ 00c375f4 bytes c3950094
- 00c33c84 ["INT_ADD", "register:40f0:8", ["const:c33c84:8", "const:4:8"]]
- 00c33c84 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c375c0 ["INT_ADD", "register:40f0:8", ["const:c375c0:8", "const:4:8"]]
+ 00c375c0 ["CALL", null, ["callee:00c61e70:8"]]
- 00c33c84 bytes 33aa0094
+ 00c375c0 bytes 2caa0094
- 00c33ca4 ["COPY", "register:4000:8", ["const:2b2000:8"]]
+ 00c375e0 ["COPY", "register:4000:8", ["const:2b3000:8"]]
- 00c33ca4 bytes e0b3fff0
+ 00c375e0 bytes e0b3ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f5880565a613758ed785ed2635712f1"></a>

### [`00c33cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md) → [`00c37628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c37628.md) _ZNSt6__ndk110__time_putD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md) · 呼出先 4件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 1件 [`00c639a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639a0.md) · 呼出先 4件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c376a4",
      "incomplete_value": true,
      "site": "00c376a4",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33d68",
      "incomplete_value": true,
      "site": "00c33d68",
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
            "const:fd8:8"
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
      "definition_site": "00c3765c",
      "incomplete_value": true,
      "site": "00c37660",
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
                "register:40a0:8"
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
      "definition_site": "00c33d20",
      "incomplete_value": true,
      "site": "00c33d24",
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
                "register:40a0:8"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37684",
      "incomplete_value": false,
      "site": "00c37688",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33d48",
      "incomplete_value": false,
      "site": "00c33d4c",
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
            "const:fe0:8"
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
      "00c37648",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37658",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37684",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c37648",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37658",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37684",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c33d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md#insn-00c33d4c) · [`00c33d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md#insn-00c33d64) · [`00c33d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md#insn-00c33d68)
- 新版 [`00c37688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c37628.md#insn-00c37688) · [`00c376a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c37628.md#insn-00c376a0) · [`00c376a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c37628.md#insn-00c376a4)

~~~diff
- 00c33d4c ["INT_ADD", "register:40f0:8", ["const:c33d4c:8", "const:4:8"]]
- 00c33d4c ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c37688 ["INT_ADD", "register:40f0:8", ["const:c37688:8", "const:4:8"]]
+ 00c37688 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c33d4c bytes 0d950094
+ 00c37688 bytes 06950094
- 00c33d64 ["INT_ADD", "register:40f0:8", ["const:c33d64:8", "const:4:8"]]
- 00c33d64 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c376a0 ["INT_ADD", "register:40f0:8", ["const:c376a0:8", "const:4:8"]]
+ 00c376a0 ["CALL", null, ["callee:00c61e70:8"]]
- 00c33d64 bytes fba90094
+ 00c376a0 bytes f4a90094
- 00c33d68 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fd8:8"]]
- 00c33d68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c376a4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e48:8"]]
+ 00c376a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c33d68 bytes a0ee07f9
+ 00c376a4 bytes a02607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ad954aa89043d0cb777cb88eff0d257"></a>

### [`00c33d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md) → [`00c376d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c376d4.md) _ZNSt6__ndk117moneypunct_bynameIcLb0EE4initEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc00.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md)
- 新版 呼出元 1件 [`00c63520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63520.md) · 呼出先 15件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.53% / 新版 99.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c379fc",
      "incomplete_value": false,
      "site": "00c37a0c",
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
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c340c0",
      "incomplete_value": false,
      "site": "00c340d0",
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
            "const:7e9:8"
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
      "00c379fc",
      "PARAM",
      [
        "storage",
        "002b17e9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c379fc",
      "PARAM",
      [
        "storage",
        "002b24ab",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c340d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md#insn-00c340d0) · [`00c33dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md#insn-00c33dc4) · [`00c33dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md#insn-00c33dd4)
- 新版 [`00c37a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c376d4.md#insn-00c37a0c) · [`00c37700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c376d4.md#insn-00c37700) · [`00c37710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c37/00c376d4.md#insn-00c37710)

~~~diff
- 00c340d0 ["INT_ADD", "register:40f0:8", ["const:c340d0:8", "const:4:8"]]
- 00c340d0 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c37a0c ["INT_ADD", "register:40f0:8", ["const:c37a0c:8", "const:4:8"]]
+ 00c37a0c ["CALL", null, ["callee:00c2a584:8"]]
- 00c340d0 bytes decaff97
+ 00c37a0c bytes decaff97
- 00c33dc4 ["INT_ADD", "register:40f0:8", ["const:c33dc4:8", "const:4:8"]]
- 00c33dc4 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c37700 ["INT_ADD", "register:40f0:8", ["const:c37700:8", "const:4:8"]]
+ 00c37700 ["CALL", null, ["callee:00c61e70:8"]]
- 00c33dc4 bytes e3a90094
+ 00c37700 bytes dca90094
- 00c33dd4 ["INT_ADD", "register:40f0:8", ["const:c33dd4:8", "const:4:8"]]
- 00c33dd4 ["CALL", null, ["callee:00c631c0:8"]]
+ 00c37710 ["INT_ADD", "register:40f0:8", ["const:c37710:8", "const:4:8"]]
+ 00c37710 ["CALL", null, ["callee:00c631c0:8"]]
- 00c33dd4 bytes b3ae0094
+ 00c37710 bytes acae0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fdea6202295fc22bfa4cb980741cff5"></a>

### [`00c34a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md) → [`00c383d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c38/00c383d0.md) _ZNSt6__ndk117moneypunct_bynameIwLb0EE4initEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc20.md) · 呼出先 17件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`006d7af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md)
- 新版 呼出元 1件 [`00c63540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63540.md) · 呼出先 17件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`006d9bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9bdc.md) [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c311e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311e8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.35% / 新版 99.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38a88",
      "incomplete_value": false,
      "site": "00c38a8c",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3514c",
      "incomplete_value": false,
      "site": "00c35150",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38aa0",
      "incomplete_value": true,
      "site": "00c38ab0",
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
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35164",
      "incomplete_value": true,
      "site": "00c35174",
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
            "const:7e9:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38acc",
      "incomplete_value": false,
      "site": "00c38ad0",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35190",
      "incomplete_value": false,
      "site": "00c35194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c38a88",
      "PARAM",
      [
        "storage",
        "0029fdd8",
        null,
        "string"
      ]
    ],
    [
      "00c38aa0",
      "PARAM",
      [
        "storage",
        "002b17e9",
        null,
        "string"
      ]
    ],
    [
      "00c38acc",
      "PARAM",
      [
        "storage",
        "0029fdd8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38a88",
      "PARAM",
      [
        "storage",
        "002a0a58",
        null,
        "string"
      ]
    ],
    [
      "00c38aa0",
      "PARAM",
      [
        "storage",
        "002b24ab",
        null,
        "string"
      ]
    ],
    [
      "00c38acc",
      "PARAM",
      [
        "storage",
        "002a0a58",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c35150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md#insn-00c35150) · [`00c35174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md#insn-00c35174) · [`00c35194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md#insn-00c35194)
- 新版 [`00c38a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c38/00c383d0.md#insn-00c38a8c) · [`00c38ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c38/00c383d0.md#insn-00c38ab0) · [`00c38ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c38/00c383d0.md#insn-00c38ad0)

~~~diff
- 00c35150 ["INT_ADD", "register:40f0:8", ["const:c35150:8", "const:4:8"]]
- 00c35150 ["CALL", null, ["callee:00c62c00:8"]]
+ 00c38a8c ["INT_ADD", "register:40f0:8", ["const:c38a8c:8", "const:4:8"]]
+ 00c38a8c ["CALL", null, ["callee:00c62c00:8"]]
- 00c35150 bytes 64a80094
+ 00c38a8c bytes 5da80094
- 00c35174 ["INT_ADD", "register:40f0:8", ["const:c35174:8", "const:4:8"]]
- 00c35174 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c38ab0 ["INT_ADD", "register:40f0:8", ["const:c38ab0:8", "const:4:8"]]
+ 00c38ab0 ["CALL", null, ["callee:00c2a584:8"]]
- 00c35174 bytes b5c6ff97
+ 00c38ab0 bytes b5c6ff97
- 00c35194 ["INT_ADD", "register:40f0:8", ["const:c35194:8", "const:4:8"]]
- 00c35194 ["CALL", null, ["callee:00c62c00:8"]]
+ 00c38ad0 ["INT_ADD", "register:40f0:8", ["const:c38ad0:8", "const:4:8"]]
+ 00c38ad0 ["CALL", null, ["callee:00c62c00:8"]]
- 00c35194 bytes 53a80094
+ 00c38ad0 bytes 4ca80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a880804ce5488dded7313593efca5509"></a>

### [`00c35790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md) → [`00c390cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c390cc.md) _ZNSt6__ndk117moneypunct_bynameIwLb1EE4initEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc30.md) · 呼出先 17件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`006d7af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md)
- 新版 呼出元 1件 [`00c63550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63550.md) · 呼出先 17件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`006d9bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9bdc.md) [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c311e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311e8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.35% / 新版 99.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c39784",
      "incomplete_value": false,
      "site": "00c39788",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35e48",
      "incomplete_value": false,
      "site": "00c35e4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3979c",
      "incomplete_value": false,
      "site": "00c397ac",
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
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35e60",
      "incomplete_value": false,
      "site": "00c35e70",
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
            "const:7e9:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c397c8",
      "incomplete_value": false,
      "site": "00c397cc",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35e8c",
      "incomplete_value": false,
      "site": "00c35e90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c39784",
      "PARAM",
      [
        "storage",
        "0029fdd8",
        null,
        "string"
      ]
    ],
    [
      "00c3979c",
      "PARAM",
      [
        "storage",
        "002b17e9",
        null,
        "string"
      ]
    ],
    [
      "00c397c8",
      "PARAM",
      [
        "storage",
        "0029fdd8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c39784",
      "PARAM",
      [
        "storage",
        "002a0a58",
        null,
        "string"
      ]
    ],
    [
      "00c3979c",
      "PARAM",
      [
        "storage",
        "002b24ab",
        null,
        "string"
      ]
    ],
    [
      "00c397c8",
      "PARAM",
      [
        "storage",
        "002a0a58",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c35e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md#insn-00c35e4c) · [`00c35e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md#insn-00c35e70) · [`00c35e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md#insn-00c35e90)
- 新版 [`00c39788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c390cc.md#insn-00c39788) · [`00c397ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c390cc.md#insn-00c397ac) · [`00c397cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c390cc.md#insn-00c397cc)

~~~diff
- 00c35e4c ["INT_ADD", "register:40f0:8", ["const:c35e4c:8", "const:4:8"]]
- 00c35e4c ["CALL", null, ["callee:00c62c00:8"]]
+ 00c39788 ["INT_ADD", "register:40f0:8", ["const:c39788:8", "const:4:8"]]
+ 00c39788 ["CALL", null, ["callee:00c62c00:8"]]
- 00c35e4c bytes 25a50094
+ 00c39788 bytes 1ea50094
- 00c35e70 ["INT_ADD", "register:40f0:8", ["const:c35e70:8", "const:4:8"]]
- 00c35e70 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c397ac ["INT_ADD", "register:40f0:8", ["const:c397ac:8", "const:4:8"]]
+ 00c397ac ["CALL", null, ["callee:00c2a584:8"]]
- 00c35e70 bytes 76c3ff97
+ 00c397ac bytes 76c3ff97
- 00c35e90 ["INT_ADD", "register:40f0:8", ["const:c35e90:8", "const:4:8"]]
- 00c35e90 ["CALL", null, ["callee:00c62c00:8"]]
+ 00c397cc ["INT_ADD", "register:40f0:8", ["const:c397cc:8", "const:4:8"]]
+ 00c397cc ["CALL", null, ["callee:00c62c00:8"]]
- 00c35e90 bytes 14a50094
+ 00c397cc bytes 0da50094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40c01f5ea6781492819c25e3887685c8"></a>

### [`00c360d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md) → [`00c39a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39a0c.md) _ZNSt6__ndk17codecvtIwc9mbstate_tED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md) [`00c5fe40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe40.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md) [`00c63760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63760.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 68.29% / 新版 68.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c39a34",
      "incomplete_value": true,
      "site": "00c39a38",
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
      "definition_site": "00c360f8",
      "incomplete_value": true,
      "site": "00c360fc",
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
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c39a9c",
      "incomplete_value": true,
      "site": "00c39a9c",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c36160",
      "incomplete_value": true,
      "site": "00c36160",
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
            "const:fd8:8"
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
      "definition_site": "00c39a50",
      "incomplete_value": true,
      "site": "00c39a54",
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
                "register:40a0:8"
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
      "definition_site": "00c36114",
      "incomplete_value": true,
      "site": "00c36118",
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
                "register:40a0:8"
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
      "00c39a2c",
      "READ",
      [
        "storage",
        "00c9d110",
        null,
        "pointer"
      ]
    ],
    [
      "00c39a38",
      "DATA",
      [
        "storage",
        "00c94bf0",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c39a44",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c39a2c",
      "READ",
      [
        "storage",
        "00ca0e30",
        null,
        "pointer"
      ]
    ],
    [
      "00c39a38",
      "DATA",
      [
        "storage",
        "00c98910",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c39a44",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c36144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md#insn-00c36144) · [`00c3615c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md#insn-00c3615c) · [`00c36160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md#insn-00c36160)
- 新版 [`00c39a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39a0c.md#insn-00c39a80) · [`00c39a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39a0c.md#insn-00c39a98) · [`00c39a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c39/00c39a0c.md#insn-00c39a9c)

~~~diff
- 00c36144 ["INT_ADD", "register:40f0:8", ["const:c36144:8", "const:4:8"]]
- 00c36144 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c39a80 ["INT_ADD", "register:40f0:8", ["const:c39a80:8", "const:4:8"]]
+ 00c39a80 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c36144 bytes 0f8c0094
+ 00c39a80 bytes 088c0094
- 00c3615c ["INT_ADD", "register:40f0:8", ["const:c3615c:8", "const:4:8"]]
- 00c3615c ["CALL", null, ["callee:00c61e70:8"]]
+ 00c39a98 ["INT_ADD", "register:40f0:8", ["const:c39a98:8", "const:4:8"]]
+ 00c39a98 ["CALL", null, ["callee:00c61e70:8"]]
- 00c3615c bytes fda00094
+ 00c39a98 bytes f6a00094
- 00c36160 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fd8:8"]]
- 00c36160 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c39a9c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e48:8"]]
+ 00c39a9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c36160 bytes a0ee07f9
+ 00c39a9c bytes a02607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16dabcd0f88b2a44437f2341c41c8298"></a>

### [`00c36754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md) → [`00c3a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a090.md) FUN_00c3a090

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c367e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c367e8.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 1件 [`00c3a124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a124.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3a0b0",
      "incomplete_value": true,
      "site": "00c3a0b4",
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
      "definition_site": "00c36774",
      "incomplete_value": true,
      "site": "00c36778",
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
      "00c3a0a8",
      "READ",
      [
        "storage",
        "00c9d0c8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a0b4",
      "DATA",
      [
        "storage",
        "00c96730",
        null,
        "undefined1[112]"
      ]
    ]
  ],
  "added": [
    [
      "00c3a0a8",
      "READ",
      [
        "storage",
        "00ca0de8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a0b4",
      "DATA",
      [
        "storage",
        "00c9a450",
        null,
        "undefined1[112]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c36764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md#insn-00c36764) · [`00c3676c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md#insn-00c3676c) · [`00c3679c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md#insn-00c3679c)
- 新版 [`00c3a0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a090.md#insn-00c3a0a0) · [`00c3a0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a090.md#insn-00c3a0a8) · [`00c3a0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a090.md#insn-00c3a0d8)

~~~diff
- 00c36764 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3a0a0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c36764 bytes 280300f0
+ 00c3a0a0 bytes 280300d0
- 00c3676c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c8:8"]]
- 00c3676c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3a0a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:de8:8"]]
+ 00c3a0a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c3676c bytes 086540f9
+ 00c3a0a8 bytes 08f546f9
- 00c3679c ["INT_ADD", "register:40f0:8", ["const:c3679c:8", "const:4:8"]]
- 00c3679c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3a0d8 ["INT_ADD", "register:40f0:8", ["const:c3a0d8:8", "const:4:8"]]
+ 00c3a0d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c3679c bytes 918a0094
+ 00c3a0d8 bytes 8a8a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2d047f6bc5b508d41d211f3e08ee215"></a>

### [`00c36814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md) → [`00c3a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a150.md) FUN_00c3a150

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c368a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368a8.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 1件 [`00c3a1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a1e4.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3a170",
      "incomplete_value": true,
      "site": "00c3a174",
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
      "definition_site": "00c36834",
      "incomplete_value": true,
      "site": "00c36838",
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
      "00c3a168",
      "READ",
      [
        "storage",
        "00c9d0d0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a174",
      "DATA",
      [
        "storage",
        "00c967b8",
        null,
        "undefined1[112]"
      ]
    ]
  ],
  "added": [
    [
      "00c3a168",
      "READ",
      [
        "storage",
        "00ca0df0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a174",
      "DATA",
      [
        "storage",
        "00c9a4d8",
        null,
        "undefined1[112]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c36824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md#insn-00c36824) · [`00c3682c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md#insn-00c3682c) · [`00c3685c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md#insn-00c3685c)
- 新版 [`00c3a160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a150.md#insn-00c3a160) · [`00c3a168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a150.md#insn-00c3a168) · [`00c3a198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a150.md#insn-00c3a198)

~~~diff
- 00c36824 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3a160 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c36824 bytes 280300f0
+ 00c3a160 bytes 280300d0
- 00c3682c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d0:8"]]
- 00c3682c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3a168 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:df0:8"]]
+ 00c3a168 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c3682c bytes 086940f9
+ 00c3a168 bytes 08f946f9
- 00c3685c ["INT_ADD", "register:40f0:8", ["const:c3685c:8", "const:4:8"]]
- 00c3685c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3a198 ["INT_ADD", "register:40f0:8", ["const:c3a198:8", "const:4:8"]]
+ 00c3a198 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c3685c bytes 618a0094
+ 00c3a198 bytes 5a8a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fa0b0c7bbf014c634e558d15f7fd50e"></a>

### [`00c368d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md) → [`00c3a210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a210.md) FUN_00c3a210

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c36968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36968.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 1件 [`00c3a2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a2a4.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3a230",
      "incomplete_value": true,
      "site": "00c3a234",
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
      "definition_site": "00c368f4",
      "incomplete_value": true,
      "site": "00c368f8",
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
      "00c3a228",
      "READ",
      [
        "storage",
        "00c9d0d8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a234",
      "DATA",
      [
        "storage",
        "00c96840",
        null,
        "undefined1[112]"
      ]
    ]
  ],
  "added": [
    [
      "00c3a228",
      "READ",
      [
        "storage",
        "00ca0df8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a234",
      "DATA",
      [
        "storage",
        "00c9a560",
        null,
        "undefined1[112]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c368e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md#insn-00c368e4) · [`00c368ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md#insn-00c368ec) · [`00c3691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md#insn-00c3691c)
- 新版 [`00c3a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a210.md#insn-00c3a220) · [`00c3a228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a210.md#insn-00c3a228) · [`00c3a258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a210.md#insn-00c3a258)

~~~diff
- 00c368e4 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3a220 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c368e4 bytes 280300f0
+ 00c3a220 bytes 280300d0
- 00c368ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d8:8"]]
- 00c368ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3a228 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:df8:8"]]
+ 00c3a228 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c368ec bytes 086d40f9
+ 00c3a228 bytes 08fd46f9
- 00c3691c ["INT_ADD", "register:40f0:8", ["const:c3691c:8", "const:4:8"]]
- 00c3691c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c3a258 ["INT_ADD", "register:40f0:8", ["const:c3a258:8", "const:4:8"]]
+ 00c3a258 ["CALL", null, ["callee:00c5cb00:8"]]
- 00c3691c bytes 318a0094
+ 00c3a258 bytes 2a8a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b748c17cea8a1f33d6d755fb50e505d6"></a>

### [`00c36be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md) → [`00c3a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md) FUN_00c3a520

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c25be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md) [`00c36bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`00c29524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29524.md) [`00c3a538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a538.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00c3a530",
      "incomplete_value": false,
      "site": "00c3a534",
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
      "definition_site": "00c36bf4",
      "incomplete_value": false,
      "site": "00c36bf8",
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
      "00c3a530",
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
      "00c3a530",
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

- 旧版 [`00c36bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md#insn-00c36bf8) · [`00c36bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md#insn-00c36bf0) · [`00c36bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md#insn-00c36bf4)
- 新版 [`00c3a534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md#insn-00c3a534) · [`00c3a52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md#insn-00c3a52c) · [`00c3a530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md#insn-00c3a530)

~~~diff
- 00c36bf8 ["INT_ADD", "register:40f0:8", ["const:c36bf8:8", "const:4:8"]]
- 00c36bf8 ["CALL", null, ["callee:0043dd18:8"]]
+ 00c3a534 ["INT_ADD", "register:40f0:8", ["const:c3a534:8", "const:4:8"]]
+ 00c3a534 ["CALL", null, ["callee:0043dd18:8"]]
- 00c36bf8 bytes bc13e097
+ 00c3a534 bytes f90de097
- 00c36bf0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00c3a52c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00c36bf0 bytes 00b4ffb0
+ 00c3a52c bytes e0b3ffd0
- 00c36bf4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00c36bf4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c36bf4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c36bf4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3a530 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00c3a530 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3a530 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3a530 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c36bf4 bytes 001c3f91
+ 00c3a530 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c59bfdb2588a27602e0c4222dff723d"></a>

### [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) → [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) FUN_00c3ac08

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 96件 [`00c08ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md) [`00c0b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md) [`00c0c078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md) [`00c0ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md) [`00c0f3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md) · 呼出先 1件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md)
- 新版 呼出元 96件 [`00c0c4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4dc.md) [`00c0f184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md) [`00c0f9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f9b4.md) [`00c125f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c125f8.md) [`00c12cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c12cdc.md) · 呼出先 1件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3ac2c",
      "incomplete_value": true,
      "site": "00c3ac30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c372f0",
      "incomplete_value": true,
      "site": "00c372f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:138:8"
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
      "00c3ac2c",
      "READ",
      [
        "storage",
        "00c9d138",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ac2c",
      "PARAM",
      [
        "storage",
        "01129140",
        "_ZNSt6__ndk16locale2id9__next_idE",
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00c3ac2c",
      "READ",
      [
        "storage",
        "00ca0e58",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ac2c",
      "PARAM",
      [
        "storage",
        "01157fb0",
        "_ZNSt6__ndk16locale2id9__next_idE",
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c372f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md#insn-00c372f4) · [`00c372e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md#insn-00c372e0) · [`00c372f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md#insn-00c372f0)
- 新版 [`00c3ac30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md#insn-00c3ac30) · [`00c3ac1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md#insn-00c3ac1c) · [`00c3ac2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md#insn-00c3ac2c)

~~~diff
- 00c372f4 ["INT_ADD", "register:40f0:8", ["const:c372f4:8", "const:4:8"]]
- 00c372f4 ["CALL", null, ["callee:00c588f0:8"]]
+ 00c3ac30 ["INT_ADD", "register:40f0:8", ["const:c3ac30:8", "const:4:8"]]
+ 00c3ac30 ["CALL", null, ["callee:00c588f0:8"]]
- 00c372f4 bytes 33770094
+ 00c3ac30 bytes 30770094
- 00c372e0 ["COPY", "register:4008:8", ["const:c9d000:8"]]
+ 00c3ac1c ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c372e0 bytes 210300d0
+ 00c3ac1c bytes 210300d0
- 00c372f0 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:138:8"]]
- 00c372f0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3ac2c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:e58:8"]]
+ 00c3ac2c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00c372f0 bytes 219c40f9
+ 00c3ac2c bytes 212c47f9
~~~


<a id="compare-8fff6aa47ba3a4d6b32828577d477c68"></a>

### [`00c37310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md) → [`00c3ac4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac4c.md) FUN_00c3ac4c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c60a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a90.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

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
      "definition_site": "00c3ac6c",
      "incomplete_value": true,
      "site": "00c3ac70",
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
      "definition_site": "00c37330",
      "incomplete_value": true,
      "site": "00c37334",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ac84",
      "incomplete_value": true,
      "site": "00c3ac88",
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
      "definition_site": "00c37348",
      "incomplete_value": true,
      "site": "00c3734c",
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
      "00c3ac64",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ac70",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c3ac7c",
      "READ",
      [
        "storage",
        "00c9d0f8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3ac64",
      "READ",
      [
        "storage",
        "00ca0e20",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ac70",
      "DATA",
      [
        "storage",
        "00c98820",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c3ac7c",
      "READ",
      [
        "storage",
        "00ca0e18",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md#insn-00c37320) · [`00c37328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md#insn-00c37328) · [`00c37338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md#insn-00c37338)
- 新版 [`00c3ac5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac4c.md#insn-00c3ac5c) · [`00c3ac64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac4c.md#insn-00c3ac64) · [`00c3ac74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac4c.md#insn-00c3ac74)

~~~diff
- 00c37320 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3ac5c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c37320 bytes 280300d0
+ 00c3ac5c bytes 280300d0
- 00c37328 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00c37328 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3ac64 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00c3ac64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c37328 bytes 088140f9
+ 00c3ac64 bytes 081147f9
- 00c37338 ["INT_ADD", "register:40f0:8", ["const:c37338:8", "const:4:8"]]
- 00c37338 ["CALL", null, ["callee:00c61e20:8"]]
+ 00c3ac74 ["INT_ADD", "register:40f0:8", ["const:c3ac74:8", "const:4:8"]]
+ 00c3ac74 ["CALL", null, ["callee:00c61e20:8"]]
- 00c37338 bytes 729c0094
+ 00c3ac74 bytes 6b9c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5be2b97c54cc3ed95c9fc3ef7e9b6bf"></a>

### [`00c37380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md) → [`00c3acbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3acbc.md) FUN_00c3acbc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md) [`00c63650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63650.md)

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
      "definition_site": "00c3acdc",
      "incomplete_value": true,
      "site": "00c3ace0",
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
      "definition_site": "00c373a0",
      "incomplete_value": true,
      "site": "00c373a4",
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
      "00c3acd4",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ace0",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c3acd4",
      "READ",
      [
        "storage",
        "00ca0e28",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ace0",
      "DATA",
      [
        "storage",
        "00c98888",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md#insn-00c37390) · [`00c37398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md#insn-00c37398) · [`00c373a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md#insn-00c373a8)
- 新版 [`00c3accc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3acbc.md#insn-00c3accc) · [`00c3acd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3acbc.md#insn-00c3acd4) · [`00c3ace4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3acbc.md#insn-00c3ace4)

~~~diff
- 00c37390 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3accc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c37390 bytes 280300d0
+ 00c3accc bytes 280300d0
- 00c37398 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
- 00c37398 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3acd4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e28:8"]]
+ 00c3acd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c37398 bytes 088540f9
+ 00c3acd4 bytes 081547f9
- 00c373a8 ["INT_ADD", "register:40f0:8", ["const:c373a8:8", "const:4:8"]]
- 00c373a8 ["CALL", null, ["callee:00c61e20:8"]]
+ 00c3ace4 ["INT_ADD", "register:40f0:8", ["const:c3ace4:8", "const:4:8"]]
+ 00c3ace4 ["CALL", null, ["callee:00c61e20:8"]]
- 00c373a8 bytes 569c0094
+ 00c3ace4 bytes 4f9c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66c09ac1b1728888fa9a580472a02c83"></a>

### [`00c37480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) → [`00c3adbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3adbc.md) FUN_00c3adbc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c092a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md) [`00c0c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e480.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0cbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0cbdc.md) [`00c100bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c100bc.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61da0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 86.76% / 新版 86.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3aeb8",
      "incomplete_value": true,
      "site": "00c3aeb8",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3757c",
      "incomplete_value": true,
      "site": "00c3757c",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3ae14",
      "incomplete_value": true,
      "site": "00c3ae24",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c374d8",
      "incomplete_value": true,
      "site": "00c374e8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3ae98",
      "incomplete_value": false,
      "site": "00c3ae9c",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3755c",
      "incomplete_value": false,
      "site": "00c37560",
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
            "const:fe0:8"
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
      "00c3ae0c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3ae14",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3ae98",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3ae0c",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3ae14",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3ae98",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c374e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md#insn-00c374e8) · [`00c37560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md#insn-00c37560) · [`00c37578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md#insn-00c37578)
- 新版 [`00c3ae24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3adbc.md#insn-00c3ae24) · [`00c3ae9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3adbc.md#insn-00c3ae9c) · [`00c3aeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3adbc.md#insn-00c3aeb4)

~~~diff
- 00c374e8 ["INT_ADD", "register:40f0:8", ["const:c374e8:8", "const:4:8"]]
- 00c374e8 ["CALL", null, ["callee:00c61da0:8"]]
+ 00c3ae24 ["INT_ADD", "register:40f0:8", ["const:c3ae24:8", "const:4:8"]]
+ 00c3ae24 ["CALL", null, ["callee:00c61da0:8"]]
- 00c374e8 bytes e69b0094
+ 00c3ae24 bytes df9b0094
- 00c37560 ["INT_ADD", "register:40f0:8", ["const:c37560:8", "const:4:8"]]
- 00c37560 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3ae9c ["INT_ADD", "register:40f0:8", ["const:c3ae9c:8", "const:4:8"]]
+ 00c3ae9c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37560 bytes 08870094
+ 00c3ae9c bytes 01870094
- 00c37578 ["INT_ADD", "register:40f0:8", ["const:c37578:8", "const:4:8"]]
- 00c37578 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3aeb4 ["INT_ADD", "register:40f0:8", ["const:c3aeb4:8", "const:4:8"]]
+ 00c3aeb4 ["CALL", null, ["callee:00c61e70:8"]]
- 00c37578 bytes f69b0094
+ 00c3aeb4 bytes ef9b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6322e0b802cd14627b4294533fefbab3"></a>

### [`00c375a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md) → [`00c3aee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aee4.md) FUN_00c3aee4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c096dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md) [`00c0cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e480.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0d018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d018.md) [`00c104ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c104ec.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61da0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3afe0",
      "incomplete_value": true,
      "site": "00c3afe0",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c376a4",
      "incomplete_value": true,
      "site": "00c376a4",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3af3c",
      "incomplete_value": true,
      "site": "00c3af4c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37600",
      "incomplete_value": true,
      "site": "00c37610",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3afc0",
      "incomplete_value": false,
      "site": "00c3afc4",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37684",
      "incomplete_value": false,
      "site": "00c37688",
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
            "const:fe0:8"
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
      "00c3af34",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3af3c",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3afc0",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3af34",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3af3c",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3afc0",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md#insn-00c37610) · [`00c37688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md#insn-00c37688) · [`00c376a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md#insn-00c376a0)
- 新版 [`00c3af4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aee4.md#insn-00c3af4c) · [`00c3afc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aee4.md#insn-00c3afc4) · [`00c3afdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aee4.md#insn-00c3afdc)

~~~diff
- 00c37610 ["INT_ADD", "register:40f0:8", ["const:c37610:8", "const:4:8"]]
- 00c37610 ["CALL", null, ["callee:00c61da0:8"]]
+ 00c3af4c ["INT_ADD", "register:40f0:8", ["const:c3af4c:8", "const:4:8"]]
+ 00c3af4c ["CALL", null, ["callee:00c61da0:8"]]
- 00c37610 bytes 9c9b0094
+ 00c3af4c bytes 959b0094
- 00c37688 ["INT_ADD", "register:40f0:8", ["const:c37688:8", "const:4:8"]]
- 00c37688 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3afc4 ["INT_ADD", "register:40f0:8", ["const:c3afc4:8", "const:4:8"]]
+ 00c3afc4 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37688 bytes be860094
+ 00c3afc4 bytes b7860094
- 00c376a0 ["INT_ADD", "register:40f0:8", ["const:c376a0:8", "const:4:8"]]
- 00c376a0 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3afdc ["INT_ADD", "register:40f0:8", ["const:c3afdc:8", "const:4:8"]]
+ 00c3afdc ["CALL", null, ["callee:00c61e70:8"]]
- 00c376a0 bytes ac9b0094
+ 00c3afdc bytes a59b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbef99b4f3f77beee8b9729f59d1be2b"></a>

### [`00c376d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md) → [`00c3b00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b00c.md) FUN_00c3b00c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c09b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md) [`00c0cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0d454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d454.md) [`00c1091c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c1091c.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61db0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b138",
      "incomplete_value": true,
      "site": "00c3b138",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c377fc",
      "incomplete_value": true,
      "site": "00c377fc",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b080",
      "incomplete_value": true,
      "site": "00c3b090",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
      "definition_site": "00c37744",
      "incomplete_value": true,
      "site": "00c37754",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b118",
      "incomplete_value": false,
      "site": "00c3b11c",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c377dc",
      "incomplete_value": false,
      "site": "00c377e0",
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
            "const:fe0:8"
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
      "00c3b078",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b080",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b118",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3b078",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b080",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b118",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md#insn-00c37754) · [`00c377e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md#insn-00c377e0) · [`00c377f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md#insn-00c377f8)
- 新版 [`00c3b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b00c.md#insn-00c3b090) · [`00c3b11c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b00c.md#insn-00c3b11c) · [`00c3b134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b00c.md#insn-00c3b134)

~~~diff
- 00c37754 ["INT_ADD", "register:40f0:8", ["const:c37754:8", "const:4:8"]]
- 00c37754 ["CALL", null, ["callee:00c61db0:8"]]
+ 00c3b090 ["INT_ADD", "register:40f0:8", ["const:c3b090:8", "const:4:8"]]
+ 00c3b090 ["CALL", null, ["callee:00c61db0:8"]]
- 00c37754 bytes 4f9b0094
+ 00c3b090 bytes 489b0094
- 00c377e0 ["INT_ADD", "register:40f0:8", ["const:c377e0:8", "const:4:8"]]
- 00c377e0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b11c ["INT_ADD", "register:40f0:8", ["const:c3b11c:8", "const:4:8"]]
+ 00c3b11c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c377e0 bytes 68860094
+ 00c3b11c bytes 61860094
- 00c377f8 ["INT_ADD", "register:40f0:8", ["const:c377f8:8", "const:4:8"]]
- 00c377f8 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b134 ["INT_ADD", "register:40f0:8", ["const:c3b134:8", "const:4:8"]]
+ 00c3b134 ["CALL", null, ["callee:00c61e70:8"]]
- 00c377f8 bytes 569b0094
+ 00c3b134 bytes 4f9b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4ae06e56a7c0b5cebce583dd730bcb1"></a>

### [`00c37828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md) → [`00c3b164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b164.md) FUN_00c3b164

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c09f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md) [`00c0d410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d890.md) [`00c10d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c10d4c.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61db0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.87% / 新版 89.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b28c",
      "incomplete_value": true,
      "site": "00c3b28c",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37950",
      "incomplete_value": true,
      "site": "00c37950",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b1d8",
      "incomplete_value": true,
      "site": "00c3b1e8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
      "definition_site": "00c3789c",
      "incomplete_value": true,
      "site": "00c378ac",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b26c",
      "incomplete_value": false,
      "site": "00c3b270",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37930",
      "incomplete_value": false,
      "site": "00c37934",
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
            "const:fe0:8"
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
      "00c3b1d0",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b1d8",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b26c",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3b1d0",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b1d8",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b26c",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c378ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md#insn-00c378ac) · [`00c37934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md#insn-00c37934) · [`00c3794c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md#insn-00c3794c)
- 新版 [`00c3b1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b164.md#insn-00c3b1e8) · [`00c3b270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b164.md#insn-00c3b270) · [`00c3b288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b164.md#insn-00c3b288)

~~~diff
- 00c378ac ["INT_ADD", "register:40f0:8", ["const:c378ac:8", "const:4:8"]]
- 00c378ac ["CALL", null, ["callee:00c61db0:8"]]
+ 00c3b1e8 ["INT_ADD", "register:40f0:8", ["const:c3b1e8:8", "const:4:8"]]
+ 00c3b1e8 ["CALL", null, ["callee:00c61db0:8"]]
- 00c378ac bytes f99a0094
+ 00c3b1e8 bytes f29a0094
- 00c37934 ["INT_ADD", "register:40f0:8", ["const:c37934:8", "const:4:8"]]
- 00c37934 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b270 ["INT_ADD", "register:40f0:8", ["const:c3b270:8", "const:4:8"]]
+ 00c3b270 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37934 bytes 13860094
+ 00c3b270 bytes 0c860094
- 00c3794c ["INT_ADD", "register:40f0:8", ["const:c3794c:8", "const:4:8"]]
- 00c3794c ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b288 ["INT_ADD", "register:40f0:8", ["const:c3b288:8", "const:4:8"]]
+ 00c3b288 ["CALL", null, ["callee:00c61e70:8"]]
- 00c3794c bytes 019b0094
+ 00c3b288 bytes fa9a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d604bcfd9c8a85b143a54ba9a000bb0"></a>

### [`00c3797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md) → [`00c3b2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b2b8.md) FUN_00c3b2b8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md) [`00c0d840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0dccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0dccc.md) [`00c1117c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c1117c.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61db0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b3d4",
      "incomplete_value": true,
      "site": "00c3b3d4",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37a98",
      "incomplete_value": true,
      "site": "00c37a98",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b32c",
      "incomplete_value": true,
      "site": "00c3b33c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
      "definition_site": "00c379f0",
      "incomplete_value": true,
      "site": "00c37a00",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b3b4",
      "incomplete_value": false,
      "site": "00c3b3b8",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37a78",
      "incomplete_value": false,
      "site": "00c37a7c",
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
            "const:fe0:8"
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
      "00c3b324",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b32c",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b3b4",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3b324",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b32c",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b3b4",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md#insn-00c37a00) · [`00c37a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md#insn-00c37a7c) · [`00c37a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md#insn-00c37a94)
- 新版 [`00c3b33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b2b8.md#insn-00c3b33c) · [`00c3b3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b2b8.md#insn-00c3b3b8) · [`00c3b3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b2b8.md#insn-00c3b3d0)

~~~diff
- 00c37a00 ["INT_ADD", "register:40f0:8", ["const:c37a00:8", "const:4:8"]]
- 00c37a00 ["CALL", null, ["callee:00c61db0:8"]]
+ 00c3b33c ["INT_ADD", "register:40f0:8", ["const:c3b33c:8", "const:4:8"]]
+ 00c3b33c ["CALL", null, ["callee:00c61db0:8"]]
- 00c37a00 bytes a49a0094
+ 00c3b33c bytes 9d9a0094
- 00c37a7c ["INT_ADD", "register:40f0:8", ["const:c37a7c:8", "const:4:8"]]
- 00c37a7c ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b3b8 ["INT_ADD", "register:40f0:8", ["const:c3b3b8:8", "const:4:8"]]
+ 00c3b3b8 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37a7c bytes c1850094
+ 00c3b3b8 bytes ba850094
- 00c37a94 ["INT_ADD", "register:40f0:8", ["const:c37a94:8", "const:4:8"]]
- 00c37a94 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b3d0 ["INT_ADD", "register:40f0:8", ["const:c3b3d0:8", "const:4:8"]]
+ 00c3b3d0 ["CALL", null, ["callee:00c61e70:8"]]
- 00c37a94 bytes af9a0094
+ 00c3b3d0 bytes a89a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ed04a84da7837a1d7a881420695dd85"></a>

### [`00c37ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md) → [`00c3b400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b400.md) FUN_00c3b400

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0a7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md) [`00c0dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0e108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e108.md) [`00c115ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c115ac.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61db0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b51c",
      "incomplete_value": true,
      "site": "00c3b51c",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37be0",
      "incomplete_value": true,
      "site": "00c37be0",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b474",
      "incomplete_value": true,
      "site": "00c3b484",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
      "definition_site": "00c37b38",
      "incomplete_value": true,
      "site": "00c37b48",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d0:8"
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
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b4fc",
      "incomplete_value": false,
      "site": "00c3b500",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37bc0",
      "incomplete_value": false,
      "site": "00c37bc4",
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
            "const:fe0:8"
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
      "00c3b46c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b474",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b4fc",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3b46c",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b474",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b4fc",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md#insn-00c37b48) · [`00c37bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md#insn-00c37bc4) · [`00c37bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md#insn-00c37bdc)
- 新版 [`00c3b484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b400.md#insn-00c3b484) · [`00c3b500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b400.md#insn-00c3b500) · [`00c3b518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b400.md#insn-00c3b518)

~~~diff
- 00c37b48 ["INT_ADD", "register:40f0:8", ["const:c37b48:8", "const:4:8"]]
- 00c37b48 ["CALL", null, ["callee:00c61db0:8"]]
+ 00c3b484 ["INT_ADD", "register:40f0:8", ["const:c3b484:8", "const:4:8"]]
+ 00c3b484 ["CALL", null, ["callee:00c61db0:8"]]
- 00c37b48 bytes 529a0094
+ 00c3b484 bytes 4b9a0094
- 00c37bc4 ["INT_ADD", "register:40f0:8", ["const:c37bc4:8", "const:4:8"]]
- 00c37bc4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b500 ["INT_ADD", "register:40f0:8", ["const:c3b500:8", "const:4:8"]]
+ 00c3b500 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37bc4 bytes 6f850094
+ 00c3b500 bytes 68850094
- 00c37bdc ["INT_ADD", "register:40f0:8", ["const:c37bdc:8", "const:4:8"]]
- 00c37bdc ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b518 ["INT_ADD", "register:40f0:8", ["const:c3b518:8", "const:4:8"]]
+ 00c3b518 ["CALL", null, ["callee:00c61e70:8"]]
- 00c37bdc bytes 5d9a0094
+ 00c3b518 bytes 569a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-846193e1bdee008f223624b2ee4751dd"></a>

### [`00c37c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md) → [`00c3b548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b548.md) FUN_00c3b548

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c0ac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md) [`00c0e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0e544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e544.md) [`00c119dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c119dc.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5d200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d200.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.19% / 新版 92.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b634",
      "incomplete_value": false,
      "site": "00c3b634",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37cf8",
      "incomplete_value": false,
      "site": "00c37cf8",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b610",
      "incomplete_value": false,
      "site": "00c3b614",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37cd4",
      "incomplete_value": false,
      "site": "00c37cd8",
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
            "const:fe0:8"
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
      "definition_site": "00c3b620",
      "incomplete_value": false,
      "site": "00c3b62c",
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
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37ce4",
      "incomplete_value": false,
      "site": "00c37cf0",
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
            "const:16c:8"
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
      "00c3b58c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b610",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b620",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3b58c",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b610",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b620",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md#insn-00c37cd8) · [`00c37cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md#insn-00c37cf0) · [`00c37cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md#insn-00c37cf8)
- 新版 [`00c3b614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b548.md#insn-00c3b614) · [`00c3b62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b548.md#insn-00c3b62c) · [`00c3b634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b548.md#insn-00c3b634)

~~~diff
- 00c37cd8 ["INT_ADD", "register:40f0:8", ["const:c37cd8:8", "const:4:8"]]
- 00c37cd8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b614 ["INT_ADD", "register:40f0:8", ["const:c3b614:8", "const:4:8"]]
+ 00c3b614 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37cd8 bytes 2a850094
+ 00c3b614 bytes 23850094
- 00c37cf0 ["INT_ADD", "register:40f0:8", ["const:c37cf0:8", "const:4:8"]]
- 00c37cf0 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b62c ["INT_ADD", "register:40f0:8", ["const:c3b62c:8", "const:4:8"]]
+ 00c3b62c ["CALL", null, ["callee:00c61e70:8"]]
- 00c37cf0 bytes 189a0094
+ 00c3b62c bytes 119a0094
- 00c37cf8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 00c37cf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c3b634 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c3b634 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c37cf8 bytes 00ed07f9
+ 00c3b634 bytes 002507f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91aeefc5b286eb324f340f6090b1243b"></a>

### [`00c37d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md) → [`00c3b660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b660.md) FUN_00c3b660

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md) [`00c0e4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c0e95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0e95c.md) [`00c11de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c11de8.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5d210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d210.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b74c",
      "incomplete_value": false,
      "site": "00c3b74c",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37e10",
      "incomplete_value": false,
      "site": "00c37e10",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b728",
      "incomplete_value": false,
      "site": "00c3b72c",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37dec",
      "incomplete_value": false,
      "site": "00c37df0",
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
            "const:fe0:8"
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
      "definition_site": "00c3b738",
      "incomplete_value": false,
      "site": "00c3b744",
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
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37dfc",
      "incomplete_value": false,
      "site": "00c37e08",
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
            "const:16c:8"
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
      "00c3b6a4",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b728",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b738",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3b6a4",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b728",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b738",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md#insn-00c37df0) · [`00c37e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md#insn-00c37e08) · [`00c37e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md#insn-00c37e10)
- 新版 [`00c3b72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b660.md#insn-00c3b72c) · [`00c3b744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b660.md#insn-00c3b744) · [`00c3b74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b660.md#insn-00c3b74c)

~~~diff
- 00c37df0 ["INT_ADD", "register:40f0:8", ["const:c37df0:8", "const:4:8"]]
- 00c37df0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b72c ["INT_ADD", "register:40f0:8", ["const:c3b72c:8", "const:4:8"]]
+ 00c3b72c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37df0 bytes e4840094
+ 00c3b72c bytes dd840094
- 00c37e08 ["INT_ADD", "register:40f0:8", ["const:c37e08:8", "const:4:8"]]
- 00c37e08 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b744 ["INT_ADD", "register:40f0:8", ["const:c3b744:8", "const:4:8"]]
+ 00c3b744 ["CALL", null, ["callee:00c61e70:8"]]
- 00c37e08 bytes d2990094
+ 00c3b744 bytes cb990094
- 00c37e10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 00c37e10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c3b74c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c3b74c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c37e10 bytes 00ed07f9
+ 00c3b74c bytes 002507f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29043b8a4d04c8cbe6fda03167216af7"></a>

### [`00c37e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md) → [`00c3b778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b778.md) FUN_00c3b778

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0b438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md) [`00c0e8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c60090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60090.md)
- 新版 呼出元 2件 [`00c0ed74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0e/00c0ed74.md) [`00c121f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c121f4.md) · 呼出先 5件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md) [`00c639b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 85.07% / 新版 85.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3b870",
      "incomplete_value": true,
      "site": "00c3b870",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37f34",
      "incomplete_value": true,
      "site": "00c37f34",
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
            "const:fd8:8"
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
      "definition_site": "00c3b850",
      "incomplete_value": false,
      "site": "00c3b854",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37f14",
      "incomplete_value": false,
      "site": "00c37f18",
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
            "const:fe0:8"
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
      "definition_site": "00c3b860",
      "incomplete_value": false,
      "site": "00c3b86c",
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
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37f24",
      "incomplete_value": false,
      "site": "00c37f30",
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
            "const:16c:8"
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
      "00c3b7c4",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b7cc",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b804",
      "READ",
      [
        "storage",
        "002c2fd0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3b7c4",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3b7cc",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3b804",
      "READ",
      [
        "storage",
        "002c3c80",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md#insn-00c37f18) · [`00c37f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md#insn-00c37f30) · [`00c37f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md#insn-00c37f34)
- 新版 [`00c3b854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b778.md#insn-00c3b854) · [`00c3b86c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b778.md#insn-00c3b86c) · [`00c3b870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b778.md#insn-00c3b870)

~~~diff
- 00c37f18 ["INT_ADD", "register:40f0:8", ["const:c37f18:8", "const:4:8"]]
- 00c37f18 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3b854 ["INT_ADD", "register:40f0:8", ["const:c3b854:8", "const:4:8"]]
+ 00c3b854 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c37f18 bytes 9a840094
+ 00c3b854 bytes 93840094
- 00c37f30 ["INT_ADD", "register:40f0:8", ["const:c37f30:8", "const:4:8"]]
- 00c37f30 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c3b86c ["INT_ADD", "register:40f0:8", ["const:c3b86c:8", "const:4:8"]]
+ 00c3b86c ["CALL", null, ["callee:00c61e70:8"]]
- 00c37f30 bytes 88990094
+ 00c3b86c bytes 81990094
- 00c37f34 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:fd8:8"]]
- 00c37f34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c3b870 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:e48:8"]]
+ 00c3b870 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c37f34 bytes 00ef07f9
+ 00c3b870 bytes 002707f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a008beb1f546ee4426464358441382e9"></a>

### [`00c383c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md) → [`00c3bcfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bcfc.md) _ZNSt6__ndk111__call_onceERVmPvPFvS2_E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md) · 呼出先 4件 [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md) [`00c5f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f500.md)
- 新版 呼出元 1件 [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md) · 呼出先 4件 [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e10.md) [`00c62e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 84.38% / 新版 84.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3bd20",
      "incomplete_value": false,
      "site": "00c3bd2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c383e4",
      "incomplete_value": false,
      "site": "00c383f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "definition_site": "00c3bda4",
      "incomplete_value": false,
      "site": "00c3bda8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38468",
      "incomplete_value": false,
      "site": "00c3846c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "definition_site": "00c3bdb8",
      "incomplete_value": false,
      "site": "00c3bdbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3847c",
      "incomplete_value": false,
      "site": "00c38480",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "00c3bd20",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ],
    [
      "00c3bd4c",
      "PARAM",
      [
        "storage",
        "01129d18",
        null,
        null
      ]
    ],
    [
      "00c3bd50",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3bd20",
      "PARAM",
      [
        "storage",
        "01158b60",
        null,
        null
      ]
    ],
    [
      "00c3bd4c",
      "PARAM",
      [
        "storage",
        "01158b88",
        null,
        null
      ]
    ],
    [
      "00c3bd50",
      "PARAM",
      [
        "storage",
        "01158b60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c383f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md#insn-00c383f0) · [`00c3846c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md#insn-00c3846c) · [`00c38480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md#insn-00c38480)
- 新版 [`00c3bd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bcfc.md#insn-00c3bd2c) · [`00c3bda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bcfc.md#insn-00c3bda8) · [`00c3bdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bcfc.md#insn-00c3bdbc)

~~~diff
- 00c383f0 ["INT_ADD", "register:40f0:8", ["const:c383f0:8", "const:4:8"]]
- 00c383f0 ["CALL", null, ["callee:00c602f0:8"]]
+ 00c3bd2c ["INT_ADD", "register:40f0:8", ["const:c3bd2c:8", "const:4:8"]]
+ 00c3bd2c ["CALL", null, ["callee:00c602f0:8"]]
- 00c383f0 bytes 78910094
+ 00c3bd2c bytes 71910094
- 00c3846c ["INT_ADD", "register:40f0:8", ["const:c3846c:8", "const:4:8"]]
- 00c3846c ["CALL", null, ["callee:00c60300:8"]]
+ 00c3bda8 ["INT_ADD", "register:40f0:8", ["const:c3bda8:8", "const:4:8"]]
+ 00c3bda8 ["CALL", null, ["callee:00c60300:8"]]
- 00c3846c bytes 5d910094
+ 00c3bda8 bytes 56910094
- 00c38480 ["INT_ADD", "register:40f0:8", ["const:c38480:8", "const:4:8"]]
- 00c38480 ["CALL", null, ["callee:00c602f0:8"]]
+ 00c3bdbc ["INT_ADD", "register:40f0:8", ["const:c3bdbc:8", "const:4:8"]]
+ 00c3bdbc ["CALL", null, ["callee:00c602f0:8"]]
- 00c38480 bytes 54910094
+ 00c3bdbc bytes 4d910094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-396404ad88819fb497e01ed9607485c4"></a>

### [`00c384d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md) → [`00c3be10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3be10.md) FUN_00c3be10

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3be30",
      "incomplete_value": false,
      "site": "00c3be34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c384f4",
      "incomplete_value": false,
      "site": "00c384f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "definition_site": "00c3be44",
      "incomplete_value": false,
      "site": "00c3be48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38508",
      "incomplete_value": false,
      "site": "00c3850c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "definition_site": "00c3be50",
      "incomplete_value": false,
      "site": "00c3be54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38514",
      "incomplete_value": false,
      "site": "00c38518",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d18:8"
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
      "00c3be30",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ],
    [
      "00c3be44",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ],
    [
      "00c3be50",
      "PARAM",
      [
        "storage",
        "01129d18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3be30",
      "PARAM",
      [
        "storage",
        "01158b60",
        null,
        null
      ]
    ],
    [
      "00c3be44",
      "PARAM",
      [
        "storage",
        "01158b60",
        null,
        null
      ]
    ],
    [
      "00c3be50",
      "PARAM",
      [
        "storage",
        "01158b88",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c384f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md#insn-00c384f8) · [`00c3850c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md#insn-00c3850c) · [`00c38518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md#insn-00c38518)
- 新版 [`00c3be34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3be10.md#insn-00c3be34) · [`00c3be48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3be10.md#insn-00c3be48) · [`00c3be54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3be10.md#insn-00c3be54)

~~~diff
- 00c384f8 ["INT_ADD", "register:40f0:8", ["const:c384f8:8", "const:4:8"]]
- 00c384f8 ["CALL", null, ["callee:00c602f0:8"]]
+ 00c3be34 ["INT_ADD", "register:40f0:8", ["const:c3be34:8", "const:4:8"]]
+ 00c3be34 ["CALL", null, ["callee:00c602f0:8"]]
- 00c384f8 bytes 36910094
+ 00c3be34 bytes 2f910094
- 00c3850c ["INT_ADD", "register:40f0:8", ["const:c3850c:8", "const:4:8"]]
- 00c3850c ["CALL", null, ["callee:00c60300:8"]]
+ 00c3be48 ["INT_ADD", "register:40f0:8", ["const:c3be48:8", "const:4:8"]]
+ 00c3be48 ["CALL", null, ["callee:00c60300:8"]]
- 00c3850c bytes 35910094
+ 00c3be48 bytes 2e910094
- 00c38518 ["INT_ADD", "register:40f0:8", ["const:c38518:8", "const:4:8"]]
- 00c38518 ["CALL", null, ["callee:00c62e10:8"]]
+ 00c3be54 ["INT_ADD", "register:40f0:8", ["const:c3be54:8", "const:4:8"]]
+ 00c3be54 ["CALL", null, ["callee:00c62e10:8"]]
- 00c38518 bytes f69b0094
+ 00c3be54 bytes ef9b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87d2255afe8a86b2d2fcc2b819d9243d"></a>

### [`00c385d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md) → [`00c3bf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bf0c.md) _ZNSt6__ndk120__get_collation_nameEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb30.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 1件 [`00c5f450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f450.md) · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c3bf70",
      "incomplete_value": true,
      "site": "00c3bf78",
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
                "register:40a8:8"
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
      "definition_site": "00c38634",
      "incomplete_value": true,
      "site": "00c3863c",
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
                "register:40a8:8"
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
      "00c3bf44",
      "READ",
      [
        "storage",
        "00c97478",
        null,
        "pointer"
      ]
    ],
    [
      "00c3bf44",
      "PARAM",
      [
        "storage",
        "002b6ffd",
        null,
        "string"
      ]
    ],
    [
      "00c3bf44",
      "READ",
      [
        "storage",
        "00c972b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3bf44",
      "READ",
      [
        "storage",
        "00c9b198",
        null,
        "pointer"
      ]
    ],
    [
      "00c3bf44",
      "PARAM",
      [
        "storage",
        "002b7ddd",
        null,
        "string"
      ]
    ],
    [
      "00c3bf44",
      "READ",
      [
        "storage",
        "00c9afd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c385f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md#insn-00c385f8) · [`00c3860c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md#insn-00c3860c) · [`00c38628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md#insn-00c38628)
- 新版 [`00c3bf34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bf0c.md#insn-00c3bf34) · [`00c3bf48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bf0c.md#insn-00c3bf48) · [`00c3bf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bf0c.md#insn-00c3bf64)

~~~diff
- 00c385f8 ["COPY", "register:40a8:8", ["const:c97108:8"]]
+ 00c3bf34 ["COPY", "register:40a8:8", ["const:c9ae28:8"]]
- 00c385f8 bytes 95582f10
+ 00c3bf34 bytes b5772f10
- 00c3860c ["INT_ADD", "register:40f0:8", ["const:c3860c:8", "const:4:8"]]
- 00c3860c ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3bf48 ["INT_ADD", "register:40f0:8", ["const:c3bf48:8", "const:4:8"]]
+ 00c3bf48 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3860c bytes 5d910094
+ 00c3bf48 bytes 56910094
- 00c38628 ["COPY", "register:4040:8", ["const:c97000:8"]]
+ 00c3bf64 ["COPY", "register:4040:8", ["const:c9b000:8"]]
- 00c38628 bytes e80200f0
+ 00c3bf64 bytes 08030090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2525ce94e29aea8e2c71cbeff0162f48"></a>

### [`00c38678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md) → [`00c3bfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bfb4.md) _ZNSt6__ndk115__get_classnameEPKcb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb40.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 1件 [`00c5f460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f460.md) · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c3c014",
      "incomplete_value": true,
      "site": "00c3c018",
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
                "register:40a8:8"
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
      "definition_site": "00c386d8",
      "incomplete_value": true,
      "site": "00c386dc",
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
                "register:40a8:8"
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
      "00c3bfec",
      "READ",
      [
        "storage",
        "00c97868",
        null,
        "pointer"
      ]
    ],
    [
      "00c3bfec",
      "PARAM",
      [
        "storage",
        "002b37ef",
        null,
        "string"
      ]
    ],
    [
      "00c3bfec",
      "READ",
      [
        "storage",
        "00c97828",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3bfec",
      "READ",
      [
        "storage",
        "00c9b588",
        null,
        "pointer"
      ]
    ],
    [
      "00c3bfec",
      "PARAM",
      [
        "storage",
        "002b458d",
        null,
        "string"
      ]
    ],
    [
      "00c3bfec",
      "READ",
      [
        "storage",
        "00c9b548",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c386a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md#insn-00c386a0) · [`00c386b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md#insn-00c386b4) · [`00c386d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md#insn-00c386d0)
- 新版 [`00c3bfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bfb4.md#insn-00c3bfdc) · [`00c3bff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bfb4.md#insn-00c3bff0) · [`00c3c00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3bfb4.md#insn-00c3c00c)

~~~diff
- 00c386a0 ["COPY", "register:40a8:8", ["const:c977f8:8"]]
+ 00c3bfdc ["COPY", "register:40a8:8", ["const:c9b518:8"]]
- 00c386a0 bytes d58a2f10
+ 00c3bfdc bytes f5a92f10
- 00c386b4 ["INT_ADD", "register:40f0:8", ["const:c386b4:8", "const:4:8"]]
- 00c386b4 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3bff0 ["INT_ADD", "register:40f0:8", ["const:c3bff0:8", "const:4:8"]]
+ 00c3bff0 ["CALL", null, ["callee:00c604a0:8"]]
- 00c386b4 bytes 33910094
+ 00c3bff0 bytes 2c910094
- 00c386d0 ["COPY", "register:4040:8", ["const:c97000:8"]]
+ 00c3c00c ["COPY", "register:4040:8", ["const:c9b000:8"]]
- 00c386d0 bytes e80200f0
+ 00c3c00c bytes e80200f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42bd3a3dc9eac2ebadfb008614b2c4e0"></a>

### [`00c387dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md) → [`00c3c118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c118.md) __cxa_bad_cast

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b010.md) · 呼出先 4件 [`00c39280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39280.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7b0.md)
- 新版 呼出元 1件 [`00c5e930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e930.md) · 呼出先 4件 [`00c3cbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cbbc.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c630d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c144",
      "incomplete_value": true,
      "site": "00c3c14c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38808",
      "incomplete_value": true,
      "site": "00c38810",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "definition_site": "00c3c148",
      "incomplete_value": true,
      "site": "00c3c14c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3880c",
      "incomplete_value": true,
      "site": "00c38810",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e98:8"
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
      "00c3c144",
      "READ",
      [
        "storage",
        "00c9ce90",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c144",
      "PARAM",
      [
        "storage",
        "00c97cb8",
        "_ZTISt8bad_cast",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3c148",
      "READ",
      [
        "storage",
        "00c9ce98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3c144",
      "READ",
      [
        "storage",
        "00ca0bb0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c144",
      "PARAM",
      [
        "storage",
        "00c9b9d8",
        "_ZTISt8bad_cast",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3c148",
      "READ",
      [
        "storage",
        "00ca0bb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md#insn-00c38810) · [`00c387f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md#insn-00c387f0) · [`00c387f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md#insn-00c387f8)
- 新版 [`00c3c14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c118.md#insn-00c3c14c) · [`00c3c12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c118.md#insn-00c3c12c) · [`00c3c134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c118.md#insn-00c3c134)

~~~diff
- 00c38810 ["INT_ADD", "register:40f0:8", ["const:c38810:8", "const:4:8"]]
- 00c38810 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c3c14c ["INT_ADD", "register:40f0:8", ["const:c3c14c:8", "const:4:8"]]
+ 00c3c14c ["CALL", null, ["callee:00c5cb60:8"]]
- 00c38810 bytes 8c820094
+ 00c3c14c bytes 85820094
- 00c387f0 ["INT_ADD", "register:40f0:8", ["const:c387f0:8", "const:4:8"]]
- 00c387f0 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00c3c12c ["INT_ADD", "register:40f0:8", ["const:c3c12c:8", "const:4:8"]]
+ 00c3c12c ["CALL", null, ["callee:00c5cb40:8"]]
- 00c387f0 bytes 8c820094
+ 00c3c12c bytes 85820094
- 00c387f8 ["INT_ADD", "register:40f0:8", ["const:c387f8:8", "const:4:8"]]
- 00c387f8 ["CALL", null, ["callee:00c630d0:8"]]
+ 00c3c134 ["INT_ADD", "register:40f0:8", ["const:c3c134:8", "const:4:8"]]
+ 00c3c134 ["CALL", null, ["callee:00c630d0:8"]]
- 00c387f8 bytes ee9b0094
+ 00c3c134 bytes e79b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b07eee07adb2bc300804d675a731a1ee"></a>

### [`00c38814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md) → [`00c3c150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c150.md) __cxa_bad_typeid

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c392dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c392dc.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c600a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c3cc18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc18.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c639c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c17c",
      "incomplete_value": true,
      "site": "00c3c184",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38840",
      "incomplete_value": true,
      "site": "00c38848",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:148:8"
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
      "definition_site": "00c3c180",
      "incomplete_value": true,
      "site": "00c3c184",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38844",
      "incomplete_value": true,
      "site": "00c38848",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:150:8"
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
      "00c3c17c",
      "READ",
      [
        "storage",
        "00c9d148",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c17c",
      "PARAM",
      [
        "storage",
        "00c97cd0",
        "_ZTISt10bad_typeid",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3c180",
      "READ",
      [
        "storage",
        "00c9d150",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3c17c",
      "READ",
      [
        "storage",
        "00ca0e68",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c17c",
      "PARAM",
      [
        "storage",
        "00c9b9f0",
        "_ZTISt10bad_typeid",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3c180",
      "READ",
      [
        "storage",
        "00ca0e70",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md#insn-00c38848) · [`00c38828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md#insn-00c38828) · [`00c38830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md#insn-00c38830)
- 新版 [`00c3c184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c150.md#insn-00c3c184) · [`00c3c164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c150.md#insn-00c3c164) · [`00c3c16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c150.md#insn-00c3c16c)

~~~diff
- 00c38848 ["INT_ADD", "register:40f0:8", ["const:c38848:8", "const:4:8"]]
- 00c38848 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c3c184 ["INT_ADD", "register:40f0:8", ["const:c3c184:8", "const:4:8"]]
+ 00c3c184 ["CALL", null, ["callee:00c5cb60:8"]]
- 00c38848 bytes 7e820094
+ 00c3c184 bytes 77820094
- 00c38828 ["INT_ADD", "register:40f0:8", ["const:c38828:8", "const:4:8"]]
- 00c38828 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00c3c164 ["INT_ADD", "register:40f0:8", ["const:c3c164:8", "const:4:8"]]
+ 00c3c164 ["CALL", null, ["callee:00c5cb40:8"]]
- 00c38828 bytes 7e820094
+ 00c3c164 bytes 77820094
- 00c38830 ["INT_ADD", "register:40f0:8", ["const:c38830:8", "const:4:8"]]
- 00c38830 ["CALL", null, ["callee:00c639c0:8"]]
+ 00c3c16c ["INT_ADD", "register:40f0:8", ["const:c3c16c:8", "const:4:8"]]
+ 00c3c16c ["CALL", null, ["callee:00c639c0:8"]]
- 00c38830 bytes 1c9e0094
+ 00c3c16c bytes 159e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32edfe3da24ecc1575c8e5259538d896"></a>

### [`00c3884c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md) → [`00c3c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c188.md) __cxa_throw_bad_array_new_length

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59360.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cc80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c1b4",
      "incomplete_value": true,
      "site": "00c3c1bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38878",
      "incomplete_value": true,
      "site": "00c38880",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f00:8"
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
      "definition_site": "00c3c1b8",
      "incomplete_value": true,
      "site": "00c3c1bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3887c",
      "incomplete_value": true,
      "site": "00c38880",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f08:8"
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
      "00c3c1b4",
      "READ",
      [
        "storage",
        "00c9bf00",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c1b4",
      "PARAM",
      [
        "storage",
        "00c979e0",
        "_ZTISt20bad_array_new_length",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3c1b8",
      "READ",
      [
        "storage",
        "00c9bf08",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3c1b4",
      "READ",
      [
        "storage",
        "00c9fc20",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c1b4",
      "PARAM",
      [
        "storage",
        "00c9b700",
        "_ZTISt20bad_array_new_length",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3c1b8",
      "READ",
      [
        "storage",
        "00c9fc28",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md#insn-00c38880) · [`00c38860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md#insn-00c38860) · [`00c38868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md#insn-00c38868)
- 新版 [`00c3c1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c188.md#insn-00c3c1bc) · [`00c3c19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c188.md#insn-00c3c19c) · [`00c3c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c188.md#insn-00c3c1a4)

~~~diff
- 00c38880 ["INT_ADD", "register:40f0:8", ["const:c38880:8", "const:4:8"]]
- 00c38880 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c3c1bc ["INT_ADD", "register:40f0:8", ["const:c3c1bc:8", "const:4:8"]]
+ 00c3c1bc ["CALL", null, ["callee:00c5cb60:8"]]
- 00c38880 bytes 70820094
+ 00c3c1bc bytes 69820094
- 00c38860 ["INT_ADD", "register:40f0:8", ["const:c38860:8", "const:4:8"]]
- 00c38860 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00c3c19c ["INT_ADD", "register:40f0:8", ["const:c3c19c:8", "const:4:8"]]
+ 00c3c19c ["CALL", null, ["callee:00c5cb40:8"]]
- 00c38860 bytes 70820094
+ 00c3c19c bytes 69820094
- 00c38868 ["INT_ADD", "register:40f0:8", ["const:c38868:8", "const:4:8"]]
- 00c38868 ["CALL", null, ["callee:00c5cc80:8"]]
+ 00c3c1a4 ["INT_ADD", "register:40f0:8", ["const:c3c1a4:8", "const:4:8"]]
+ 00c3c1a4 ["CALL", null, ["callee:00c5cc80:8"]]
- 00c38868 bytes be820094
+ 00c3c1a4 bytes b7820094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b7e2b582e974292bbd0aedf9bc363e3"></a>

### [`00c38884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md) → [`00c3c1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c1c0.md) __cxa_guard_acquire

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) · 呼出先 5件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f500.md) [`00c600e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600e0.md)
- 新版 呼出元 1件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) · 呼出先 5件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e20.md) [`00c63a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 83.78% / 新版 83.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3c1f4",
      "incomplete_value": false,
      "site": "00c3c200",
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
            "const:c46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c388b8",
      "incomplete_value": false,
      "site": "00c388c4",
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
            "const:ef1:8"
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
      "definition_site": "00c3c1fc",
      "incomplete_value": false,
      "site": "00c3c204",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c388c0",
      "incomplete_value": false,
      "site": "00c388c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "definition_site": "00c3c284",
      "incomplete_value": false,
      "site": "00c3c288",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38948",
      "incomplete_value": false,
      "site": "00c3894c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "00c3c1fc",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c3c200",
      "DATA",
      [
        "storage",
        "002b7ef1",
        null,
        "string"
      ]
    ],
    [
      "00c3c24c",
      "PARAM",
      [
        "storage",
        "01129d70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3c1fc",
      "PARAM",
      [
        "storage",
        "01158bb8",
        null,
        null
      ]
    ],
    [
      "00c3c200",
      "DATA",
      [
        "storage",
        "002b8c46",
        null,
        "string"
      ]
    ],
    [
      "00c3c24c",
      "PARAM",
      [
        "storage",
        "01158be0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c388c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md#insn-00c388c8) · [`00c3894c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md#insn-00c3894c) · [`00c3899c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md#insn-00c3899c)
- 新版 [`00c3c204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c1c0.md#insn-00c3c204) · [`00c3c288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c1c0.md#insn-00c3c288) · [`00c3c2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c1c0.md#insn-00c3c2d8)

~~~diff
- 00c388c8 ["INT_ADD", "register:40f0:8", ["const:c388c8:8", "const:4:8"]]
- 00c388c8 ["CALL", null, ["callee:00c602f0:8"]]
+ 00c3c204 ["INT_ADD", "register:40f0:8", ["const:c3c204:8", "const:4:8"]]
+ 00c3c204 ["CALL", null, ["callee:00c602f0:8"]]
- 00c388c8 bytes 42900094
+ 00c3c204 bytes 3b900094
- 00c3894c ["INT_ADD", "register:40f0:8", ["const:c3894c:8", "const:4:8"]]
- 00c3894c ["CALL", null, ["callee:00c60300:8"]]
+ 00c3c288 ["INT_ADD", "register:40f0:8", ["const:c3c288:8", "const:4:8"]]
+ 00c3c288 ["CALL", null, ["callee:00c60300:8"]]
- 00c3894c bytes 25900094
+ 00c3c288 bytes 1e900094
- 00c3899c ["INT_ADD", "register:40f0:8", ["const:c3899c:8", "const:4:8"]]
- 00c3899c ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c2d8 ["INT_ADD", "register:40f0:8", ["const:c3c2d8:8", "const:4:8"]]
+ 00c3c2d8 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c3899c bytes 61020094
+ 00c3c2d8 bytes 61020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27cd79c095a7808441b767810dbc08f9"></a>

### [`00c389c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md) → [`00c3c304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c304.md) __cxa_guard_release

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)
- 新版 呼出元 1件 [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) · 呼出先 4件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.49% / 新版 80.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c328",
      "incomplete_value": false,
      "site": "00c3c32c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c389ec",
      "incomplete_value": false,
      "site": "00c389f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "definition_site": "00c3c340",
      "incomplete_value": false,
      "site": "00c3c344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38a04",
      "incomplete_value": false,
      "site": "00c38a08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "definition_site": "00c3c354",
      "incomplete_value": false,
      "site": "00c3c358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38a18",
      "incomplete_value": false,
      "site": "00c38a1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d70:8"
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
      "00c3c328",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c3c340",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c3c354",
      "PARAM",
      [
        "storage",
        "01129d70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3c328",
      "PARAM",
      [
        "storage",
        "01158bb8",
        null,
        null
      ]
    ],
    [
      "00c3c340",
      "PARAM",
      [
        "storage",
        "01158bb8",
        null,
        null
      ]
    ],
    [
      "00c3c354",
      "PARAM",
      [
        "storage",
        "01158be0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c389f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md#insn-00c389f0) · [`00c38a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md#insn-00c38a08) · [`00c38a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md#insn-00c38a1c)
- 新版 [`00c3c32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c304.md#insn-00c3c32c) · [`00c3c344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c304.md#insn-00c3c344) · [`00c3c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c304.md#insn-00c3c358)

~~~diff
- 00c389f0 ["INT_ADD", "register:40f0:8", ["const:c389f0:8", "const:4:8"]]
- 00c389f0 ["CALL", null, ["callee:00c602f0:8"]]
+ 00c3c32c ["INT_ADD", "register:40f0:8", ["const:c3c32c:8", "const:4:8"]]
+ 00c3c32c ["CALL", null, ["callee:00c602f0:8"]]
- 00c389f0 bytes f88f0094
+ 00c3c32c bytes f18f0094
- 00c38a08 ["INT_ADD", "register:40f0:8", ["const:c38a08:8", "const:4:8"]]
- 00c38a08 ["CALL", null, ["callee:00c60300:8"]]
+ 00c3c344 ["INT_ADD", "register:40f0:8", ["const:c3c344:8", "const:4:8"]]
+ 00c3c344 ["CALL", null, ["callee:00c60300:8"]]
- 00c38a08 bytes f68f0094
+ 00c3c344 bytes ef8f0094
- 00c38a1c ["INT_ADD", "register:40f0:8", ["const:c38a1c:8", "const:4:8"]]
- 00c38a1c ["CALL", null, ["callee:00c62e10:8"]]
+ 00c3c358 ["INT_ADD", "register:40f0:8", ["const:c3c358:8", "const:4:8"]]
+ 00c3c358 ["CALL", null, ["callee:00c62e10:8"]]
- 00c38a1c bytes b59a0094
+ 00c3c358 bytes ae9a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25c9a94ac94571d1df4374dd0ec0e330"></a>

### [`00c38a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md) → [`00c3c3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c3ac.md) __cxa_guard_abort

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c592c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592c0.md) · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)
- 新版 呼出元 1件 [`00c5cbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbe0.md) · 呼出先 4件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md) [`00c62e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62e10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c3c4",
      "incomplete_value": false,
      "site": "00c3c3c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38a88",
      "incomplete_value": false,
      "site": "00c38a8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "definition_site": "00c3c3e0",
      "incomplete_value": false,
      "site": "00c3c3e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38aa4",
      "incomplete_value": false,
      "site": "00c38aa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "definition_site": "00c3c3f4",
      "incomplete_value": false,
      "site": "00c3c3f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38ab8",
      "incomplete_value": false,
      "site": "00c38abc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d70:8"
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
      "00c3c3c4",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c3c3e0",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c3c3f4",
      "PARAM",
      [
        "storage",
        "01129d70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3c3c4",
      "PARAM",
      [
        "storage",
        "01158bb8",
        null,
        null
      ]
    ],
    [
      "00c3c3e0",
      "PARAM",
      [
        "storage",
        "01158bb8",
        null,
        null
      ]
    ],
    [
      "00c3c3f4",
      "PARAM",
      [
        "storage",
        "01158be0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md#insn-00c38a8c) · [`00c38aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md#insn-00c38aa8) · [`00c38abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md#insn-00c38abc)
- 新版 [`00c3c3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c3ac.md#insn-00c3c3c8) · [`00c3c3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c3ac.md#insn-00c3c3e4) · [`00c3c3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c3ac.md#insn-00c3c3f8)

~~~diff
- 00c38a8c ["INT_ADD", "register:40f0:8", ["const:c38a8c:8", "const:4:8"]]
- 00c38a8c ["CALL", null, ["callee:00c602f0:8"]]
+ 00c3c3c8 ["INT_ADD", "register:40f0:8", ["const:c3c3c8:8", "const:4:8"]]
+ 00c3c3c8 ["CALL", null, ["callee:00c602f0:8"]]
- 00c38a8c bytes d18f0094
+ 00c3c3c8 bytes ca8f0094
- 00c38aa8 ["INT_ADD", "register:40f0:8", ["const:c38aa8:8", "const:4:8"]]
- 00c38aa8 ["CALL", null, ["callee:00c60300:8"]]
+ 00c3c3e4 ["INT_ADD", "register:40f0:8", ["const:c3c3e4:8", "const:4:8"]]
+ 00c3c3e4 ["CALL", null, ["callee:00c60300:8"]]
- 00c38aa8 bytes ce8f0094
+ 00c3c3e4 bytes c78f0094
- 00c38abc ["INT_ADD", "register:40f0:8", ["const:c38abc:8", "const:4:8"]]
- 00c38abc ["CALL", null, ["callee:00c62e10:8"]]
+ 00c3c3f8 ["INT_ADD", "register:40f0:8", ["const:c3c3f8:8", "const:4:8"]]
+ 00c3c3f8 ["CALL", null, ["callee:00c62e10:8"]]
- 00c38abc bytes 8d9a0094
+ 00c3c3f8 bytes 869a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-199bbfcf37f3aa869b22554eeb601080"></a>

### [`00c38b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md) → [`00c3c448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c448.md) FUN_00c3c448

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c460",
      "incomplete_value": false,
      "site": "00c3c464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38b24",
      "incomplete_value": false,
      "site": "00c38b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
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
      "definition_site": "00c3c484",
      "incomplete_value": true,
      "site": "00c3c488",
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
            "const:b3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38b48",
      "incomplete_value": true,
      "site": "00c38b4c",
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
            "const:eba:8"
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
      "00c3c460",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c3c484",
      "PARAM",
      [
        "storage",
        "002a0eba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c460",
      "PARAM",
      [
        "storage",
        "01158bb8",
        null,
        null
      ]
    ],
    [
      "00c3c484",
      "PARAM",
      [
        "storage",
        "002a1b3a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md#insn-00c38b28) · [`00c38b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md#insn-00c38b4c) · [`00c38b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md#insn-00c38b20)
- 新版 [`00c3c464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c448.md#insn-00c3c464) · [`00c3c488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c448.md#insn-00c3c488) · [`00c3c45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c448.md#insn-00c3c45c)

~~~diff
- 00c38b28 ["INT_ADD", "register:40f0:8", ["const:c38b28:8", "const:4:8"]]
- 00c38b28 ["CALL", null, ["callee:00c60300:8"]]
+ 00c3c464 ["INT_ADD", "register:40f0:8", ["const:c3c464:8", "const:4:8"]]
+ 00c3c464 ["CALL", null, ["callee:00c60300:8"]]
- 00c38b28 bytes ae8f0094
+ 00c3c464 bytes a78f0094
- 00c38b4c ["INT_ADD", "register:40f0:8", ["const:c38b4c:8", "const:4:8"]]
- 00c38b4c ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c488 ["INT_ADD", "register:40f0:8", ["const:c3c488:8", "const:4:8"]]
+ 00c3c488 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38b4c bytes f5010094
+ 00c3c488 bytes f5010094
- 00c38b20 ["COPY", "register:4000:8", ["const:1129000:8"]]
+ 00c3c45c ["COPY", "register:4000:8", ["const:1158000:8"]]
- 00c38b20 bytes 802700b0
+ 00c3c45c bytes e0280090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcdf7174a850dbdd04e2e057ec05305c"></a>

### [`00c38ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md) → [`00c3c4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4e4.md) FUN_00c3c4e4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c38bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bc4.md) [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)
- 新版 呼出元 2件 [`00c3c500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c500.md) [`00c57b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57b34.md) · 呼出先 1件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c4f8",
      "incomplete_value": true,
      "site": "00c3c4fc",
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
            "const:b19:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38bbc",
      "incomplete_value": true,
      "site": "00c38bc0",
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
            "const:eba:8"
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
      "00c3c4f8",
      "PARAM",
      [
        "storage",
        "002a2eba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c4f8",
      "PARAM",
      [
        "storage",
        "002a3b19",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md#insn-00c38bc0) · [`00c38bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md#insn-00c38bb4) · [`00c38bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md#insn-00c38bb8)
- 新版 [`00c3c4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4e4.md#insn-00c3c4fc) · [`00c3c4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4e4.md#insn-00c3c4f0) · [`00c3c4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4e4.md#insn-00c3c4f4)

~~~diff
- 00c38bc0 ["INT_ADD", "register:40f0:8", ["const:c38bc0:8", "const:4:8"]]
- 00c38bc0 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c4fc ["INT_ADD", "register:40f0:8", ["const:c3c4fc:8", "const:4:8"]]
+ 00c3c4fc ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38bc0 bytes d8010094
+ 00c3c4fc bytes d8010094
- 00c38bb4 ["COPY", "register:0:8", ["register:4000:8"]]
- 00c38bb4 ["INT_ADD", "register:40f0:8", ["const:c38bb4:8", "const:4:8"]]
- 00c38bb4 ["CALLIND", null, ["register:0:8"]]
+ 00c3c4f0 ["COPY", "register:0:8", ["register:4000:8"]]
+ 00c3c4f0 ["INT_ADD", "register:40f0:8", ["const:c3c4f0:8", "const:4:8"]]
+ 00c3c4f0 ["CALLIND", null, ["register:0:8"]]
- 00c38bb4 bytes 00003fd6
+ 00c3c4f0 bytes 00003fd6
- 00c38bb8 ["COPY", "register:4000:8", ["const:2a2000:8"]]
+ 00c3c4f4 ["COPY", "register:4000:8", ["const:2a3000:8"]]
- 00c38bb8 bytes 40b3ffd0
+ 00c3c4f4 bytes 20b3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdeabe3f98b5883f4bad476b28417adf"></a>

### [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) → [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) FUN_00c3c530

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 8件 [`00c38b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b68.md) [`00c5330c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md) [`00c53414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md) [`00c535dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md) [`00c5388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md) · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)
- 新版 呼出元 8件 [`00c3c4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4a4.md) [`00c56c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56c48.md) [`00c56d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d50.md) [`00c56f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56f18.md) [`00c571c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c571c8.md) · 呼出先 1件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c544",
      "incomplete_value": false,
      "site": "00c3c548",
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
            "const:61f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38c08",
      "incomplete_value": false,
      "site": "00c38c0c",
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
            "const:9c0:8"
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
      "00c3c544",
      "PARAM",
      [
        "storage",
        "002a89c0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c544",
      "PARAM",
      [
        "storage",
        "002a961f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md#insn-00c38c0c) · [`00c38c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md#insn-00c38c00) · [`00c38c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md#insn-00c38c04)
- 新版 [`00c3c548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md#insn-00c3c548) · [`00c3c53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md#insn-00c3c53c) · [`00c3c540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md#insn-00c3c540)

~~~diff
- 00c38c0c ["INT_ADD", "register:40f0:8", ["const:c38c0c:8", "const:4:8"]]
- 00c38c0c ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c548 ["INT_ADD", "register:40f0:8", ["const:c3c548:8", "const:4:8"]]
+ 00c3c548 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38c0c bytes c5010094
+ 00c3c548 bytes c5010094
- 00c38c00 ["COPY", "register:0:8", ["register:4000:8"]]
- 00c38c00 ["INT_ADD", "register:40f0:8", ["const:c38c00:8", "const:4:8"]]
- 00c38c00 ["CALLIND", null, ["register:0:8"]]
+ 00c3c53c ["COPY", "register:0:8", ["register:4000:8"]]
+ 00c3c53c ["INT_ADD", "register:40f0:8", ["const:c3c53c:8", "const:4:8"]]
+ 00c3c53c ["CALLIND", null, ["register:0:8"]]
- 00c38c00 bytes 00003fd6
+ 00c3c53c bytes 00003fd6
- 00c38c04 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00c3c540 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00c38c04 bytes 80b3ff90
+ 00c3c540 bytes 60b3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4283f31b76574f9b9c7e9f3d8be0d7e4"></a>

### [`00c38c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md) → [`00c3c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c574.md) FUN_00c3c574

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00c38b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b68.md) [`00c38be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38be0.md) [`00c38dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38dd8.md) · 呼出先 6件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c39644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md) [`00c5315c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5315c.md) [`00c53168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53168.md) [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)
- 新版 呼出元 3件 [`00c3c4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4a4.md) [`00c3c51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c51c.md) [`00c3c714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c714.md) · 呼出先 6件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c3cf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf80.md) [`00c56a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a98.md) [`00c56aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56aa4.md) [`00c639f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.78% / 新版 91.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3c59c",
      "incomplete_value": false,
      "site": "00c3c5a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:c9f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38c60",
      "incomplete_value": false,
      "site": "00c38c64",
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
            "const:ff4:8"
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
      "definition_site": "00c3c5e0",
      "incomplete_value": false,
      "site": "00c3c5e8",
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
            "const:564:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38ca4",
      "incomplete_value": false,
      "site": "00c38cac",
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
            "const:8ad:8"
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
      "definition_site": "00c3c5e4",
      "incomplete_value": true,
      "site": "00c3c5e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38ca8",
      "incomplete_value": true,
      "site": "00c38cac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bb0:8"
              ]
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
      "00c3c59c",
      "PARAM",
      [
        "storage",
        "002c1ff4",
        null,
        "string"
      ]
    ],
    [
      "00c3c5e0",
      "PARAM",
      [
        "storage",
        "002b08ad",
        null,
        "string"
      ]
    ],
    [
      "00c3c5e4",
      "READ",
      [
        "storage",
        "00ca5bb0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c3c59c",
      "PARAM",
      [
        "storage",
        "002c2c9f",
        null,
        "string"
      ]
    ],
    [
      "00c3c5e0",
      "PARAM",
      [
        "storage",
        "002b1564",
        null,
        "string"
      ]
    ],
    [
      "00c3c5e4",
      "READ",
      [
        "storage",
        "00ca98d0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md#insn-00c38c64) · [`00c38cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md#insn-00c38cac) · [`00c38d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md#insn-00c38d40)
- 新版 [`00c3c5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c574.md#insn-00c3c5a0) · [`00c3c5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c574.md#insn-00c3c5e8) · [`00c3c67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c574.md#insn-00c3c67c)

~~~diff
- 00c38c64 ["INT_ADD", "register:40f0:8", ["const:c38c64:8", "const:4:8"]]
- 00c38c64 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c5a0 ["INT_ADD", "register:40f0:8", ["const:c3c5a0:8", "const:4:8"]]
+ 00c3c5a0 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38c64 bytes af010094
+ 00c3c5a0 bytes af010094
- 00c38cac ["INT_ADD", "register:40f0:8", ["const:c38cac:8", "const:4:8"]]
- 00c38cac ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c5e8 ["INT_ADD", "register:40f0:8", ["const:c3c5e8:8", "const:4:8"]]
+ 00c3c5e8 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38cac bytes 9d010094
+ 00c3c5e8 bytes 9d010094
- 00c38d40 ["INT_ADD", "register:40f0:8", ["const:c38d40:8", "const:4:8"]]
- 00c38d40 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c67c ["INT_ADD", "register:40f0:8", ["const:c3c67c:8", "const:4:8"]]
+ 00c3c67c ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38d40 bytes 78010094
+ 00c3c67c bytes 78010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb6c4a5af9914ed489ccc2a7c51fb594"></a>

### [`00c38d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md) → [`00c3c6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c6c0.md) FUN_00c3c6c0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`00c38b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b54.md) [`00c38bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bc4.md) [`00c38da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38da4.md) · 呼出先 1件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 3件 [`00c3c490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c490.md) [`00c3c500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c500.md) [`00c3c6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c6e0.md) · 呼出先 1件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3c6d8",
      "incomplete_value": false,
      "site": "00c3c6d8",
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
            "const:8d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38d9c",
      "incomplete_value": false,
      "site": "00c38d9c",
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
            "const:bb0:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3c6d4",
      "incomplete_value": false,
      "site": "00c3c6d8",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38d98",
      "incomplete_value": false,
      "site": "00c38d9c",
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
            "const:8b6:8"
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
      "00c3c6d8",
      "WRITE",
      [
        "storage",
        "00ca5bb0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c6d8",
      "DATA",
      [
        "storage",
        "002b18b6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c6d8",
      "WRITE",
      [
        "storage",
        "00ca98d0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c6d8",
      "DATA",
      [
        "storage",
        "002b2578",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md#insn-00c38d9c) · [`00c38d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md#insn-00c38d90) · [`00c38d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md#insn-00c38d94)
- 新版 [`00c3c6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c6c0.md#insn-00c3c6d8) · [`00c3c6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c6c0.md#insn-00c3c6cc) · [`00c3c6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c6c0.md#insn-00c3c6d0)

~~~diff
- 00c38d9c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:bb0:8"]]
- 00c38d9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c3c6d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8d0:8"]]
+ 00c3c6d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c38d9c bytes 09d905f9
+ 00c3c6d8 bytes 096904f9
- 00c38d90 ["COPY", "register:4040:8", ["const:ca5000:8"]]
+ 00c3c6cc ["COPY", "register:4040:8", ["const:ca9000:8"]]
- 00c38d90 bytes 680300b0
+ 00c3c6cc bytes 680300b0
- 00c38d94 ["COPY", "register:4048:8", ["const:2b1000:8"]]
+ 00c3c6d0 ["COPY", "register:4048:8", ["const:2b2000:8"]]
- 00c38d94 bytes c9b3ffb0
+ 00c3c6d0 bytes a9b3ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7612bf4fb055e8092cc75a867eba08f9"></a>

### [`00c38ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md) → [`00c3c7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7dc.md) __cxa_deleted_virtual

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md)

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
      "definition_site": "00c3c7ec",
      "incomplete_value": false,
      "site": "00c3c7f0",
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
            "const:b78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38eb0",
      "incomplete_value": false,
      "site": "00c38eb4",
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
            "const:d98:8"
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
      "00c3c7ec",
      "PARAM",
      [
        "storage",
        "002b5d98",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c7ec",
      "PARAM",
      [
        "storage",
        "002b6b78",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md#insn-00c38eb4) · [`00c38eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md#insn-00c38eac) · [`00c38eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md#insn-00c38eb0)
- 新版 [`00c3c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7dc.md#insn-00c3c7f0) · [`00c3c7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7dc.md#insn-00c3c7e8) · [`00c3c7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7dc.md#insn-00c3c7ec)

~~~diff
- 00c38eb4 ["INT_ADD", "register:40f0:8", ["const:c38eb4:8", "const:4:8"]]
- 00c38eb4 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3c7f0 ["INT_ADD", "register:40f0:8", ["const:c3c7f0:8", "const:4:8"]]
+ 00c3c7f0 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c38eb4 bytes 1b010094
+ 00c3c7f0 bytes 1b010094
- 00c38eac ["COPY", "register:4000:8", ["const:2b5000:8"]]
+ 00c3c7e8 ["COPY", "register:4000:8", ["const:2b6000:8"]]
- 00c38eac bytes e0b3ffb0
+ 00c3c7e8 bytes c0b3ffd0
- 00c38eb0 ["COPY", "tmp:0:8", ["const:d98:8"]]
- 00c38eb0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38eb0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38eb0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3c7ec ["COPY", "tmp:0:8", ["const:b78:8"]]
+ 00c3c7ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c7ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c7ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38eb0 bytes 00603691
+ 00c3c7ec bytes 00e02d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b483e1a4b8d1640009f7e19512cfcc3"></a>

### [`00c38eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eec.md) → [`00c3c828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c828.md) _ZNKSt9exception4whatEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c3c830",
      "incomplete_value": false,
      "site": "00c3c834",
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
            "const:b0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38ef4",
      "incomplete_value": false,
      "site": "00c38ef8",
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
            "const:e3f:8"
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
      "00c3c830",
      "DATA",
      [
        "storage",
        "002a3e3f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c830",
      "DATA",
      [
        "storage",
        "002a4b0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eec.md#insn-00c38ef0) · [`00c38ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eec.md#insn-00c38ef4)
- 新版 [`00c3c82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c828.md#insn-00c3c82c) · [`00c3c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c828.md#insn-00c3c830)

~~~diff
- 00c38ef0 ["COPY", "register:4000:8", ["const:2a3000:8"]]
+ 00c3c82c ["COPY", "register:4000:8", ["const:2a4000:8"]]
- 00c38ef0 bytes 40b3fff0
+ 00c3c82c bytes 40b3ff90
- 00c38ef4 ["COPY", "tmp:0:8", ["const:e3f:8"]]
- 00c38ef4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38ef4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38ef4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3c830 ["COPY", "tmp:0:8", ["const:b0a:8"]]
+ 00c3c830 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c830 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c830 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38ef4 bytes 00fc3891
+ 00c3c830 bytes 00282c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c97a10bcd72569a90c764d721f68c13"></a>

### [`00c38f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f28.md) → [`00c3c864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c864.md) _ZNKSt13bad_exception4whatEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c3c86c",
      "incomplete_value": false,
      "site": "00c3c870",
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
            "const:216:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38f30",
      "incomplete_value": false,
      "site": "00c38f34",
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
            "const:55f:8"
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
      "00c3c86c",
      "DATA",
      [
        "storage",
        "002ae55f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c86c",
      "DATA",
      [
        "storage",
        "002af216",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f28.md#insn-00c38f2c) · [`00c38f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f28.md#insn-00c38f30)
- 新版 [`00c3c868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c864.md#insn-00c3c868) · [`00c3c86c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c864.md#insn-00c3c86c)

~~~diff
- 00c38f2c ["COPY", "register:4000:8", ["const:2ae000:8"]]
+ 00c3c868 ["COPY", "register:4000:8", ["const:2af000:8"]]
- 00c38f2c bytes a0b3ffd0
+ 00c3c868 bytes 80b3fff0
- 00c38f30 ["COPY", "tmp:0:8", ["const:55f:8"]]
- 00c38f30 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38f30 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38f30 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3c86c ["COPY", "tmp:0:8", ["const:216:8"]]
+ 00c3c86c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c86c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c86c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38f30 bytes 007c1591
+ 00c3c86c bytes 00580891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-216c8bfe821860ddebf0e7304b7648c6"></a>

### [`00c38f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f7c.md) → [`00c3c8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c8b8.md) _ZNKSt9bad_alloc4whatEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c3c8c0",
      "incomplete_value": false,
      "site": "00c3c8c4",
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
            "const:7c6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38f84",
      "incomplete_value": false,
      "site": "00c38f88",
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
            "const:b46:8"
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
      "00c3c8c0",
      "DATA",
      [
        "storage",
        "002aab46",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c8c0",
      "DATA",
      [
        "storage",
        "002ab7c6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f7c.md#insn-00c38f80) · [`00c38f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f7c.md#insn-00c38f84)
- 新版 [`00c3c8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c8b8.md#insn-00c3c8bc) · [`00c3c8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c8b8.md#insn-00c3c8c0)

~~~diff
- 00c38f80 ["COPY", "register:4000:8", ["const:2aa000:8"]]
+ 00c3c8bc ["COPY", "register:4000:8", ["const:2ab000:8"]]
- 00c38f80 bytes 80b3ffd0
+ 00c3c8bc bytes 60b3fff0
- 00c38f84 ["COPY", "tmp:0:8", ["const:b46:8"]]
- 00c38f84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38f84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38f84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3c8c0 ["COPY", "tmp:0:8", ["const:7c6:8"]]
+ 00c3c8c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c8c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c8c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38f84 bytes 00182d91
+ 00c3c8c0 bytes 00181f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-505d513f0b136a8b4e3d044933895e72"></a>

### [`00c38fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fd0.md) → [`00c3c90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c90c.md) _ZNKSt20bad_array_new_length4whatEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c3c914",
      "incomplete_value": false,
      "site": "00c3c918",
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
            "const:ea9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38fd8",
      "incomplete_value": false,
      "site": "00c38fdc",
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
            "const:1ff:8"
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
      "00c3c914",
      "DATA",
      [
        "storage",
        "002a51ff",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3c914",
      "DATA",
      [
        "storage",
        "002a5ea9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fd0.md#insn-00c38fd8)
- 新版 [`00c3c914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c90c.md#insn-00c3c914)

~~~diff
- 00c38fd8 ["COPY", "tmp:0:8", ["const:1ff:8"]]
- 00c38fd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38fd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38fd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3c914 ["COPY", "tmp:0:8", ["const:ea9:8"]]
+ 00c3c914 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c914 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3c914 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38fd8 bytes 00fc0791
+ 00c3c914 bytes 00a43a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3be2b8f719af8b7b7adad30518f505f0"></a>

### [`00c38fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md) → [`00c3c91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c91c.md) _ZNSt12out_of_rangeD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 10件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c59230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59230.md) · 呼出先 3件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 10件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00b44f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44f10.md) [`00bfce1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bfc/00bfce1c.md) [`00c5cb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb50.md) · 呼出先 3件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00c3c93c",
      "incomplete_value": true,
      "site": "00c3c944",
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
      "definition_site": "00c39000",
      "incomplete_value": true,
      "site": "00c39008",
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
      "00c3c934",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c944",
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
      "00c3c934",
      "READ",
      [
        "storage",
        "00ca0ae0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c944",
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

- 旧版 [`00c38ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md#insn-00c38ff0) · [`00c38ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md#insn-00c38ff8) · [`00c39010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md#insn-00c39010)
- 新版 [`00c3c92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c91c.md#insn-00c3c92c) · [`00c3c934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c91c.md#insn-00c3c934) · [`00c3c94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c91c.md#insn-00c3c94c)

~~~diff
- 00c38ff0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c3c92c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c38ff0 bytes 28030090
+ 00c3c92c bytes 28030090
- 00c38ff8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
- 00c38ff8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3c934 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae0:8"]]
+ 00c3c934 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c38ff8 bytes 08e146f9
+ 00c3c934 bytes 087145f9
- 00c39010 ["INT_ADD", "register:40f0:8", ["const:c39010:8", "const:4:8"]]
- 00c39010 ["CALL", null, ["callee:00c588f0:8"]]
+ 00c3c94c ["INT_ADD", "register:40f0:8", ["const:c3c94c:8", "const:4:8"]]
+ 00c3c94c ["CALL", null, ["callee:00c588f0:8"]]
- 00c39010 bytes ec6f0094
+ 00c3c94c bytes e96f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5d9f72c5eeacf51b5f14a6bf3d616a7"></a>

### [`00c39070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md) → [`00c3c9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c9ac.md) _ZNSt13runtime_errorD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 8件 [`006d7a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7a64.md) [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md) [`00bf1dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md) [`00c5bbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbf0.md) [`00c5f2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2a0.md) · 呼出先 3件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 8件 [`006d9b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b48.md) [`00bf4f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4f98.md) [`00bf5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5700.md) [`00c5f510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f510.md) [`00c62bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bc0.md) · 呼出先 3件 [`00c588f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c588f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00c3c9cc",
      "incomplete_value": true,
      "site": "00c3c9d4",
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
      "definition_site": "00c39090",
      "incomplete_value": true,
      "site": "00c39098",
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
      "00c3c9c4",
      "READ",
      [
        "storage",
        "00c9cdc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c9d4",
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
      "00c3c9c4",
      "READ",
      [
        "storage",
        "00ca0ae8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3c9d4",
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

- 旧版 [`00c39080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md#insn-00c39080) · [`00c39088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md#insn-00c39088) · [`00c390a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md#insn-00c390a0)
- 新版 [`00c3c9bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c9ac.md#insn-00c3c9bc) · [`00c3c9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c9ac.md#insn-00c3c9c4) · [`00c3c9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c9ac.md#insn-00c3c9dc)

~~~diff
- 00c39080 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c3c9bc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c39080 bytes 080300f0
+ 00c3c9bc bytes 28030090
- 00c39088 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc8:8"]]
- 00c39088 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3c9c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae8:8"]]
+ 00c3c9c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c39088 bytes 08e546f9
+ 00c3c9c4 bytes 087545f9
- 00c390a0 ["INT_ADD", "register:40f0:8", ["const:c390a0:8", "const:4:8"]]
- 00c390a0 ["CALL", null, ["callee:00c588f0:8"]]
+ 00c3c9dc ["INT_ADD", "register:40f0:8", ["const:c3c9dc:8", "const:4:8"]]
+ 00c3c9dc ["CALL", null, ["callee:00c588f0:8"]]
- 00c390a0 bytes c86f0094
+ 00c3c9dc bytes c56f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4eae4698e8cb41b2a4486ccaed2930e"></a>

### [`00c39310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39310.md) → [`00c3cc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc4c.md) _ZNKSt10bad_typeid4whatEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c3cc54",
      "incomplete_value": false,
      "site": "00c3cc58",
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
            "const:873:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39318",
      "incomplete_value": false,
      "site": "00c3931c",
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
            "const:b65:8"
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
      "00c3cc54",
      "DATA",
      [
        "storage",
        "002beb65",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3cc54",
      "DATA",
      [
        "storage",
        "002bf873",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39310.md#insn-00c39314) · [`00c39318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39310.md#insn-00c39318)
- 新版 [`00c3cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc4c.md#insn-00c3cc50) · [`00c3cc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc4c.md#insn-00c3cc54)

~~~diff
- 00c39314 ["COPY", "register:4000:8", ["const:2be000:8"]]
+ 00c3cc50 ["COPY", "register:4000:8", ["const:2bf000:8"]]
- 00c39314 bytes 20b4ffb0
+ 00c3cc50 bytes 00b4fff0
- 00c39318 ["COPY", "tmp:0:8", ["const:b65:8"]]
- 00c39318 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c39318 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c39318 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c3cc54 ["COPY", "tmp:0:8", ["const:873:8"]]
+ 00c3cc54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3cc54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c3cc54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c39318 bytes 00942d91
+ 00c3cc54 bytes 00cc2191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c81c7ea64000a12bda4414461acbb00"></a>

### [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) → [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) FUN_00c3cc5c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 22件 [`00c38884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md) [`00c389c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md) [`00c38a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md) [`00c38b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md) [`00c38ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md) · 呼出先 10件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md) [`00c5b5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b5b0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5fa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa30.md) [`00c601a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c601a0.md)
- 新版 呼出元 22件 [`00c3c1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c1c0.md) [`00c3c304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c304.md) [`00c3c3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c3ac.md) [`00c3c448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c448.md) [`00c3c4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4e4.md) · 呼出先 10件 [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md) [`00c5eed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eed0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63350.md) [`00c63ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63ac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3cc90",
      "incomplete_value": false,
      "site": "00c3ccbc",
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
            "const:b5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39354",
      "incomplete_value": false,
      "site": "00c39380",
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
            "const:e92:8"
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
      "definition_site": "00c3ccb8",
      "incomplete_value": true,
      "site": "00c3ccbc",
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
      "definition_site": "00c3937c",
      "incomplete_value": true,
      "site": "00c39380",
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
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3cd34",
      "incomplete_value": false,
      "site": "00c3cd40",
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
            "const:8b3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c393f8",
      "incomplete_value": false,
      "site": "00c39404",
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
            "const:bc6:8"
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
      "00c3cc90",
      "PARAM",
      [
        "storage",
        "002c0e92",
        null,
        "string"
      ]
    ],
    [
      "00c3ccb4",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ccb8",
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
      "00c3cc90",
      "PARAM",
      [
        "storage",
        "002c1b5e",
        null,
        "string"
      ]
    ],
    [
      "00c3ccb4",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3ccb8",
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

- 旧版 [`00c39380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md#insn-00c39380) · [`00c39404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md#insn-00c39404) · [`00c39418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md#insn-00c39418)
- 新版 [`00c3ccbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md#insn-00c3ccbc) · [`00c3cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md#insn-00c3cd40) · [`00c3cd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md#insn-00c3cd54)

~~~diff
- 00c39380 ["INT_ADD", "register:40f0:8", ["const:c39380:8", "const:4:8"]]
- 00c39380 ["CALL", null, ["callee:00c5ee70:8"]]
+ 00c3ccbc ["INT_ADD", "register:40f0:8", ["const:c3ccbc:8", "const:4:8"]]
+ 00c3ccbc ["CALL", null, ["callee:00c5ee70:8"]]
- 00c39380 bytes 74880094
+ 00c3ccbc bytes 6d880094
- 00c39404 ["INT_ADD", "register:40f0:8", ["const:c39404:8", "const:4:8"]]
- 00c39404 ["CALL", null, ["callee:00c63ae0:8"]]
+ 00c3cd40 ["INT_ADD", "register:40f0:8", ["const:c3cd40:8", "const:4:8"]]
+ 00c3cd40 ["CALL", null, ["callee:00c63ae0:8"]]
- 00c39404 bytes 6f9b0094
+ 00c3cd40 bytes 689b0094
- 00c39418 ["INT_ADD", "register:40f0:8", ["const:c39418:8", "const:4:8"]]
- 00c39418 ["CALL", null, ["callee:00c63af0:8"]]
+ 00c3cd54 ["INT_ADD", "register:40f0:8", ["const:c3cd54:8", "const:4:8"]]
+ 00c3cd54 ["CALL", null, ["callee:00c63af0:8"]]
- 00c39418 bytes 6e9b0094
+ 00c3cd54 bytes 679b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a28634491ddcacd1aacb7ed53e62041"></a>

### [`00c39644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md) → [`00c3cf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf80.md) FUN_00c3cf80

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c38c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md) · 呼出先 2件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)
- 新版 呼出元 1件 [`00c3c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c574.md) · 呼出先 2件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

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
      "definition_site": "00c3cfc4",
      "incomplete_value": true,
      "site": "00c3cfc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39688",
      "incomplete_value": true,
      "site": "00c3968c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1a8:8"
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
      "definition_site": "00c3cfb4",
      "incomplete_value": true,
      "site": "00c3cfc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39678",
      "incomplete_value": true,
      "site": "00c3968c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1b0:8"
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
      "00c3cfb0",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3cfb4",
      "READ",
      [
        "storage",
        "00c9d1b0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3cfb4",
      "PARAM",
      [
        "storage",
        "00c97d00",
        "_ZTIN10__cxxabiv117__class_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c3cfb0",
      "READ",
      [
        "storage",
        "00ca0ec8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3cfb4",
      "READ",
      [
        "storage",
        "00ca0ed0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3cfb4",
      "PARAM",
      [
        "storage",
        "00c9ba20",
        "_ZTIN10__cxxabiv117__class_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3968c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md#insn-00c3968c) · [`00c39668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md#insn-00c39668) · [`00c39670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md#insn-00c39670)
- 新版 [`00c3cfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf80.md#insn-00c3cfc8) · [`00c3cfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf80.md#insn-00c3cfa4) · [`00c3cfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf80.md#insn-00c3cfac)

~~~diff
- 00c3968c ["INT_ADD", "register:40f0:8", ["const:c3968c:8", "const:4:8"]]
- 00c3968c ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3cfc8 ["INT_ADD", "register:40f0:8", ["const:c3cfc8:8", "const:4:8"]]
+ 00c3cfc8 ["CALL", null, ["callee:00c5d260:8"]]
- 00c3968c bytes ad800094
+ 00c3cfc8 bytes a6800094
- 00c39668 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3cfa4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c39668 bytes 28030090
+ 00c3cfa4 bytes 28030090
- 00c39670 ["COPY", "register:4010:8", ["const:c9d000:8"]]
+ 00c3cfac ["COPY", "register:4010:8", ["const:ca0000:8"]]
- 00c39670 bytes 22030090
+ 00c3cfac bytes 22030090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03d5d613328ce0a02d174928c4e55cbe"></a>

### [`00c39c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md) → [`00c3d564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d564.md) FUN_00c3d564

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3d5c4",
      "incomplete_value": true,
      "site": "00c3d5c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39c88",
      "incomplete_value": true,
      "site": "00c39c8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1a8:8"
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
      "definition_site": "00c3d5b4",
      "incomplete_value": true,
      "site": "00c3d5c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39c78",
      "incomplete_value": true,
      "site": "00c39c8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1b8:8"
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
      "00c3d5b0",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d5b4",
      "READ",
      [
        "storage",
        "00c9d1b8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d5b4",
      "PARAM",
      [
        "storage",
        "00c97d18",
        "_ZTIN10__cxxabiv117__pbase_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c3d5b0",
      "READ",
      [
        "storage",
        "00ca0ec8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d5b4",
      "READ",
      [
        "storage",
        "00ca0ed8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d5b4",
      "PARAM",
      [
        "storage",
        "00c9ba38",
        "_ZTIN10__cxxabiv117__pbase_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md#insn-00c39c8c) · [`00c39c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md#insn-00c39c54) · [`00c39c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md#insn-00c39c68)
- 新版 [`00c3d5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d564.md#insn-00c3d5c8) · [`00c3d590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d564.md#insn-00c3d590) · [`00c3d5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d564.md#insn-00c3d5a4)

~~~diff
- 00c39c8c ["INT_ADD", "register:40f0:8", ["const:c39c8c:8", "const:4:8"]]
- 00c39c8c ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3d5c8 ["INT_ADD", "register:40f0:8", ["const:c3d5c8:8", "const:4:8"]]
+ 00c3d5c8 ["CALL", null, ["callee:00c5d260:8"]]
- 00c39c8c bytes 2d7f0094
+ 00c3d5c8 bytes 267f0094
- 00c39c54 ["INT_ADD", "register:40f0:8", ["const:c39c54:8", "const:4:8"]]
- 00c39c54 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3d590 ["INT_ADD", "register:40f0:8", ["const:c3d590:8", "const:4:8"]]
+ 00c3d590 ["CALL", null, ["callee:00c604a0:8"]]
- 00c39c54 bytes cb8b0094
+ 00c3d590 bytes c48b0094
- 00c39c68 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3d5a4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c39c68 bytes 28030090
+ 00c3d5a4 bytes 080300f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a54a622a8f338b91993f1e202099f580"></a>

### [`00c39cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md) → [`00c3d610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d610.md) FUN_00c3d610

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c39f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39f90.md) [`00c3a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a084.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c3d8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d8cc.md) [`00c3d9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d9c0.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 89.14% / 新版 89.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 11件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c3d63c",
      "incomplete_value": true,
      "site": "00c3d640",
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
      "definition_site": "00c39d00",
      "incomplete_value": true,
      "site": "00c39d04",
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
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c3d750",
      "incomplete_value": true,
      "site": "00c3d754",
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
                "register:4040:8"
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
      "definition_site": "00c39e14",
      "incomplete_value": true,
      "site": "00c39e18",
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
                "register:4040:8"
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
    "ordinal": 13,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3d6a0",
      "incomplete_value": true,
      "site": "00c3d6ac",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:ec8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39d64",
      "incomplete_value": true,
      "site": "00c39d70",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:1a8:8"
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
      "00c3d638",
      "READ",
      [
        "storage",
        "00c9d1c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d6a0",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d6a0",
      "PARAM",
      [
        "storage",
        "00c97ce8",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c3d638",
      "READ",
      [
        "storage",
        "00ca0ee0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d6a0",
      "READ",
      [
        "storage",
        "00ca0ec8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3d6a0",
      "PARAM",
      [
        "storage",
        "00c9ba08",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md#insn-00c39d70) · [`00c39da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md#insn-00c39da8) · [`00c39e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md#insn-00c39e2c)
- 新版 [`00c3d6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d610.md#insn-00c3d6ac) · [`00c3d6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d610.md#insn-00c3d6e4) · [`00c3d768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d610.md#insn-00c3d768)

~~~diff
- 00c39d70 ["INT_ADD", "register:40f0:8", ["const:c39d70:8", "const:4:8"]]
- 00c39d70 ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3d6ac ["INT_ADD", "register:40f0:8", ["const:c3d6ac:8", "const:4:8"]]
+ 00c3d6ac ["CALL", null, ["callee:00c5d260:8"]]
- 00c39d70 bytes f47e0094
+ 00c3d6ac bytes ed7e0094
- 00c39da8 ["INT_ADD", "register:40f0:8", ["const:c39da8:8", "const:4:8"]]
- 00c39da8 ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3d6e4 ["INT_ADD", "register:40f0:8", ["const:c3d6e4:8", "const:4:8"]]
+ 00c3d6e4 ["CALL", null, ["callee:00c5d260:8"]]
- 00c39da8 bytes e67e0094
+ 00c3d6e4 bytes df7e0094
- 00c39e2c ["INT_ADD", "register:40f0:8", ["const:c39e2c:8", "const:4:8"]]
- 00c39e2c ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3d768 ["INT_ADD", "register:40f0:8", ["const:c3d768:8", "const:4:8"]]
+ 00c3d768 ["CALL", null, ["callee:00c5d260:8"]]
- 00c39e2c bytes c57e0094
+ 00c3d768 bytes be7e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f09cd2e32834c8d39a78738dddbe1e6f"></a>

### [`00c3a124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md) → [`00c3da60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3da60.md) FUN_00c3da60

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 86.81% / 新版 86.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c3da84",
      "incomplete_value": true,
      "site": "00c3da88",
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
                "register:40a8:8"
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
      "definition_site": "00c3a148",
      "incomplete_value": true,
      "site": "00c3a14c",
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
                "register:40a8:8"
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
      "definition_site": "00c3dad0",
      "incomplete_value": true,
      "site": "00c3dae0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3a194",
      "incomplete_value": true,
      "site": "00c3a1a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1a8:8"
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
      "definition_site": "00c3dadc",
      "incomplete_value": true,
      "site": "00c3dae0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ef8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3a1a0",
      "incomplete_value": true,
      "site": "00c3a1a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1d8:8"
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
      "00c3da80",
      "READ",
      [
        "storage",
        "00c9d1c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3dad0",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3dad0",
      "PARAM",
      [
        "storage",
        "00c97ce8",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c3da80",
      "READ",
      [
        "storage",
        "00ca0ee0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3dad0",
      "READ",
      [
        "storage",
        "00ca0ec8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3dad0",
      "PARAM",
      [
        "storage",
        "00c9ba08",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3a1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md#insn-00c3a1a4) · [`00c3a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md#insn-00c3a1d4) · [`00c3a20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md#insn-00c3a20c)
- 新版 [`00c3dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3da60.md#insn-00c3dae0) · [`00c3db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3da60.md#insn-00c3db10) · [`00c3db48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3da60.md#insn-00c3db48)

~~~diff
- 00c3a1a4 ["INT_ADD", "register:40f0:8", ["const:c3a1a4:8", "const:4:8"]]
- 00c3a1a4 ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3dae0 ["INT_ADD", "register:40f0:8", ["const:c3dae0:8", "const:4:8"]]
+ 00c3dae0 ["CALL", null, ["callee:00c5d260:8"]]
- 00c3a1a4 bytes e77d0094
+ 00c3dae0 bytes e07d0094
- 00c3a1d4 ["INT_ADD", "register:40f0:8", ["const:c3a1d4:8", "const:4:8"]]
- 00c3a1d4 ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3db10 ["INT_ADD", "register:40f0:8", ["const:c3db10:8", "const:4:8"]]
+ 00c3db10 ["CALL", null, ["callee:00c5d260:8"]]
- 00c3a1d4 bytes db7d0094
+ 00c3db10 bytes d47d0094
- 00c3a20c ["INT_ADD", "register:40f0:8", ["const:c3a20c:8", "const:4:8"]]
- 00c3a20c ["CALL", null, ["callee:00c5d260:8"]]
+ 00c3db48 ["INT_ADD", "register:40f0:8", ["const:c3db48:8", "const:4:8"]]
+ 00c3db48 ["CALL", null, ["callee:00c5d260:8"]]
- 00c3a20c bytes cd7d0094
+ 00c3db48 bytes c67d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57e618a333a1b610afcea78024289c47"></a>

### [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) → [`00c3e6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md) __cxa_demangle

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c60120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60120.md) · 呼出先 10件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00c63a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a40.md) · 呼出先 10件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f868.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.35% / 新版 98.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ea18",
      "incomplete_value": false,
      "site": "00c3ea18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:830:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3b0dc",
      "incomplete_value": false,
      "site": "00c3b0dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "ordinal": 90,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3eb70",
      "incomplete_value": false,
      "site": "00c3eb7c",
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
            "const:b6e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3b234",
      "incomplete_value": false,
      "site": "00c3b240",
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
            "const:e3a:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3ec58",
      "incomplete_value": false,
      "site": "00c3ec70",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3b31c",
      "incomplete_value": false,
      "site": "00c3b334",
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
            "const:ed5:8"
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
      "00c3ea18",
      "DATA",
      [
        "storage",
        "00c9ab10",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3eb70",
      "PARAM",
      [
        "storage",
        "002b9e3a",
        null,
        "string"
      ]
    ],
    [
      "00c3ec58",
      "PARAM",
      [
        "storage",
        "002a0ed5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3ea18",
      "DATA",
      [
        "storage",
        "00c9e830",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3eb70",
      "PARAM",
      [
        "storage",
        "002bab6e",
        null,
        "string"
      ]
    ],
    [
      "00c3ec58",
      "PARAM",
      [
        "storage",
        "002a1b55",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3b240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md#insn-00c3b240) · [`00c3b334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md#insn-00c3b334) · [`00c3adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md#insn-00c3adf0)
- 新版 [`00c3eb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md#insn-00c3eb7c) · [`00c3ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md#insn-00c3ec70) · [`00c3e72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md#insn-00c3e72c)

~~~diff
- 00c3b240 ["INT_ADD", "register:40f0:8", ["const:c3b240:8", "const:4:8"]]
- 00c3b240 ["CALL", null, ["callee:00c3f868:8"]]
+ 00c3eb7c ["INT_ADD", "register:40f0:8", ["const:c3eb7c:8", "const:4:8"]]
+ 00c3eb7c ["CALL", null, ["callee:00c3f868:8"]]
- 00c3b240 bytes 3b030094
+ 00c3eb7c bytes 3b030094
- 00c3b334 ["INT_ADD", "register:40f0:8", ["const:c3b334:8", "const:4:8"]]
- 00c3b334 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3ec70 ["INT_ADD", "register:40f0:8", ["const:c3ec70:8", "const:4:8"]]
+ 00c3ec70 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c3b334 bytes fbf7ff97
+ 00c3ec70 bytes fbf7ff97
- 00c3adf0 ["INT_ADD", "register:40f0:8", ["const:c3adf0:8", "const:4:8"]]
- 00c3adf0 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c3e72c ["INT_ADD", "register:40f0:8", ["const:c3e72c:8", "const:4:8"]]
+ 00c3e72c ["CALL", null, ["callee:00c5cc30:8"]]
- 00c3adf0 bytes 48790094
+ 00c3e72c bytes 41790094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32f1ccd950f22874c400b0721f18e7b1"></a>

### [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) → [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) FUN_00c3edc8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 31件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c3bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md)
- 新版 呼出元 5件 [`00c3e6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md) [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 31件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f7dc.md) [`00c3f868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f868.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.26% / 新版 98.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3eff0",
      "incomplete_value": false,
      "site": "00c3eff0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3b6b4",
      "incomplete_value": false,
      "site": "00c3b6b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3f434",
      "incomplete_value": false,
      "site": "00c3f434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3baf8",
      "incomplete_value": false,
      "site": "00c3baf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "ordinal": 67,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3f638",
      "incomplete_value": false,
      "site": "00c3f644",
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
            "const:def:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3bcfc",
      "incomplete_value": false,
      "site": "00c3bd08",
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
            "const:f:8"
          ]
        ]
      ]
    },
    "ordinal": 42,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3eff0",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f294",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f2b8",
      "DATA",
      [
        "storage",
        "002b08fe",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3eff0",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f294",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f2b8",
      "DATA",
      [
        "storage",
        "002b15b5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3bd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md#insn-00c3bd08) · [`00c3be50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md#insn-00c3be50) · [`00c3b4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md#insn-00c3b4bc)
- 新版 [`00c3f644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md#insn-00c3f644) · [`00c3f78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md#insn-00c3f78c) · [`00c3edf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md#insn-00c3edf8)

~~~diff
- 00c3bd08 ["INT_ADD", "register:40f0:8", ["const:c3bd08:8", "const:4:8"]]
- 00c3bd08 ["CALL", null, ["callee:00c3f868:8"]]
+ 00c3f644 ["INT_ADD", "register:40f0:8", ["const:c3f644:8", "const:4:8"]]
+ 00c3f644 ["CALL", null, ["callee:00c3f868:8"]]
- 00c3bd08 bytes 89000094
+ 00c3f644 bytes 89000094
- 00c3be50 ["INT_ADD", "register:40f0:8", ["const:c3be50:8", "const:4:8"]]
- 00c3be50 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c3f78c ["INT_ADD", "register:40f0:8", ["const:c3f78c:8", "const:4:8"]]
+ 00c3f78c ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c3be50 bytes 34f5ff97
+ 00c3f78c bytes 34f5ff97
- 00c3b4bc ["INT_ADD", "register:40f0:8", ["const:c3b4bc:8", "const:4:8"]]
- 00c3b4bc ["CALL", null, ["callee:00c40cb4:8"]]
+ 00c3edf8 ["INT_ADD", "register:40f0:8", ["const:c3edf8:8", "const:4:8"]]
+ 00c3edf8 ["CALL", null, ["callee:00c40cb4:8"]]
- 00c3b4bc bytes af070094
+ 00c3edf8 bytes af070094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea64bcb5d32f5cbf82a5d6ba46681e6e"></a>

### [`00c3bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md) → [`00c3f868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f868.md) FUN_00c3f868

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3e6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md) [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3f8d8",
      "incomplete_value": false,
      "site": "00c3f8d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3bf9c",
      "incomplete_value": false,
      "site": "00c3bf9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "00c3f8d8",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3f8d8",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3bf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md#insn-00c3bf64) · [`00c3bf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md#insn-00c3bf8c) · [`00c3bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md#insn-00c3bf90)
- 新版 [`00c3f8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f868.md#insn-00c3f8a0) · [`00c3f8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f868.md#insn-00c3f8c8) · [`00c3f8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f868.md#insn-00c3f8cc)

~~~diff
- 00c3bf64 ["INT_ADD", "register:40f0:8", ["const:c3bf64:8", "const:4:8"]]
- 00c3bf64 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c3f8a0 ["INT_ADD", "register:40f0:8", ["const:c3f8a0:8", "const:4:8"]]
+ 00c3f8a0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3bf64 bytes fb7c0094
+ 00c3f8a0 bytes f47c0094
- 00c3bf8c ["INT_ADD", "register:40f0:8", ["const:c3bf8c:8", "const:4:8"]]
- 00c3bf8c ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c3f8c8 ["INT_ADD", "register:40f0:8", ["const:c3f8c8:8", "const:4:8"]]
+ 00c3f8c8 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c3bf8c bytes e1740094
+ 00c3f8c8 bytes da740094
- 00c3bf90 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c3f8cc ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3bf90 bytes e80200b0
+ 00c3f8cc bytes e80200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3a28b93b3b69d685fabb35d82d8b146"></a>

### [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) → [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) FUN_00c3f91c

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 15件 [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 38件 [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md) [`00c3f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md)
- 新版 呼出元 15件 [`00c3e6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e6d0.md) [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 38件 [`00c3f7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f7dc.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c418b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c418b8.md) [`00c42e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42e2c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.14% / 新版 93.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 21件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3fb00",
      "incomplete_value": false,
      "site": "00c3fb00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3c1c4",
      "incomplete_value": false,
      "site": "00c3c1c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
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
      "definition_site": "00c3fb70",
      "incomplete_value": false,
      "site": "00c3fb70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3c234",
      "incomplete_value": false,
      "site": "00c3c234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3fbe0",
      "incomplete_value": false,
      "site": "00c3fbe0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3c2a4",
      "incomplete_value": false,
      "site": "00c3c2a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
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
      "00c3f968",
      "DATA",
      [
        "storage",
        "00312a60",
        "switchD_00c3c034::switchdataD_00312a60",
        "ushort"
      ]
    ],
    [
      "00c3fa80",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3fb00",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3f968",
      "DATA",
      [
        "storage",
        "00313fb8",
        "switchD_00c3f970::switchdataD_00313fb8",
        "ushort"
      ]
    ],
    [
      "00c3fa80",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3fb00",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md#insn-00c3c020) · [`00c3c024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md#insn-00c3c024) · [`00c3c028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md#insn-00c3c028)
- 新版 [`00c3f95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md#insn-00c3f95c) · [`00c3f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md#insn-00c3f960)

~~~diff
- 00c3c020 ["COPY", "register:4068:8", ["const:312000:8"]]
+ 00c3f95c ["COPY", "register:4068:8", ["const:313000:8"]]
- 00c3c020 bytes adb6ffd0
+ 00c3f95c bytes adb6ff90
- 00c3c024 ["COPY", "tmp:0:8", ["const:a60:8"]]
- 00c3c024 ["INT_CARRY", "register:105:1", ["register:4068:8", "tmp:0:8"]]
- 00c3c024 ["INT_SCARRY", "register:106:1", ["register:4068:8", "tmp:0:8"]]
- 00c3c024 ["INT_ADD", "tmp:1:8", ["register:4068:8", "tmp:0:8"]]
+ 00c3f960 ["COPY", "tmp:0:8", ["const:fb8:8"]]
+ 00c3f960 ["INT_CARRY", "register:105:1", ["register:4068:8", "tmp:0:8"]]
+ 00c3f960 ["INT_SCARRY", "register:106:1", ["register:4068:8", "tmp:0:8"]]
+ 00c3f960 ["INT_ADD", "tmp:1:8", ["register:4068:8", "tmp:0:8"]]
- 00c3c024 bytes ad812991
+ 00c3f960 bytes ade13e91
- 00c3c028 ["COPY", "register:4070:8", ["const:c3c038:8"]]
- 00c3c028 bytes 8e000010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fb8023768dd76c3cb864ac051dfc4cb"></a>

### [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) → [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) FUN_00c40e5c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 7件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c43cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md) · 呼出先 19件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c3d378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md)
- 新版 呼出元 7件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) [`00c47610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47610.md) · 呼出先 19件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f7dc.md) [`00c40cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40cb4.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c41c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41c80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.24% / 新版 98.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41258",
      "incomplete_value": false,
      "site": "00c41258",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3d91c",
      "incomplete_value": false,
      "site": "00c3d91c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "ordinal": 44,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4127c",
      "incomplete_value": false,
      "site": "00c4127c",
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
            "const:a7e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3d940",
      "incomplete_value": false,
      "site": "00c3d940",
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
            "const:d6b:8"
          ]
        ]
      ]
    },
    "ordinal": 47,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41544",
      "incomplete_value": false,
      "site": "00c41544",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3dc08",
      "incomplete_value": false,
      "site": "00c3dc08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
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
      "00c40fbc",
      "PARAM",
      [
        "storage",
        "002b18ea",
        null,
        "string"
      ]
    ],
    [
      "00c4113c",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41258",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c40fbc",
      "PARAM",
      [
        "storage",
        "002b25ac",
        null,
        "string"
      ]
    ],
    [
      "00c4113c",
      "DATA",
      [
        "storage",
        "00c9e590",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41258",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3d688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md#insn-00c3d688) · [`00c3d5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md#insn-00c3d5b0) · [`00c3d600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md#insn-00c3d600)
- 新版 [`00c40fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md#insn-00c40fc4) · [`00c40eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md#insn-00c40eec) · [`00c40f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md#insn-00c40f3c)

~~~diff
- 00c3d688 ["INT_ADD", "register:40f0:8", ["const:c3d688:8", "const:4:8"]]
- 00c3d688 ["CALL", null, ["callee:00c51d40:8"]]
+ 00c40fc4 ["INT_ADD", "register:40f0:8", ["const:c40fc4:8", "const:4:8"]]
+ 00c40fc4 ["CALL", null, ["callee:00c51d40:8"]]
- 00c3d688 bytes 5f430094
+ 00c40fc4 bytes 5f430094
- 00c3d5b0 ["INT_ADD", "register:40f0:8", ["const:c3d5b0:8", "const:4:8"]]
- 00c3d5b0 ["CALL", null, ["callee:00c430a4:8"]]
+ 00c40eec ["INT_ADD", "register:40f0:8", ["const:c40eec:8", "const:4:8"]]
+ 00c40eec ["CALL", null, ["callee:00c430a4:8"]]
- 00c3d5b0 bytes 6e080094
+ 00c40eec bytes 6e080094
- 00c3d600 ["INT_ADD", "register:40f0:8", ["const:c3d600:8", "const:4:8"]]
- 00c3d600 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c40f3c ["INT_ADD", "register:40f0:8", ["const:c40f3c:8", "const:4:8"]]
+ 00c40f3c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3d600 bytes 74770094
+ 00c40f3c bytes 6d770094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78ad724df8de300fb602b38be7e8b06e"></a>

### [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) → [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) FUN_00c41590

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 13件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md)
- 新版 呼出元 4件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 13件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md)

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
      "definition_site": "00c41808",
      "incomplete_value": false,
      "site": "00c4180c",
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
            "const:f1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3decc",
      "incomplete_value": false,
      "site": "00c3ded0",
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
            "const:272:8"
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
      "00c417c0",
      "DATA",
      [
        "storage",
        "00c9a8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c417c0",
      "DATA",
      [
        "storage",
        "00c9a950",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41808",
      "PARAM",
      [
        "storage",
        "002a5272",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c417c0",
      "DATA",
      [
        "storage",
        "00c9e600",
        null,
        "undefined *"
      ]
    ],
    [
      "00c417c0",
      "DATA",
      [
        "storage",
        "00c9e670",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41808",
      "PARAM",
      [
        "storage",
        "002a5f1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md#insn-00c3ded0) · [`00c3dcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md#insn-00c3dcc4) · [`00c3dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md#insn-00c3dcec)
- 新版 [`00c4180c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md#insn-00c4180c) · [`00c41600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md#insn-00c41600) · [`00c41628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md#insn-00c41628)

~~~diff
- 00c3ded0 ["INT_ADD", "register:40f0:8", ["const:c3ded0:8", "const:4:8"]]
- 00c3ded0 ["CALL", null, ["callee:00c5cc20:8"]]
+ 00c4180c ["INT_ADD", "register:40f0:8", ["const:c4180c:8", "const:4:8"]]
+ 00c4180c ["CALL", null, ["callee:00c5cc20:8"]]
- 00c3ded0 bytes 0c6d0094
+ 00c4180c bytes 056d0094
- 00c3dcc4 ["INT_ADD", "register:40f0:8", ["const:c3dcc4:8", "const:4:8"]]
- 00c3dcc4 ["CALL", null, ["callee:00c3edc8:8"]]
+ 00c41600 ["INT_ADD", "register:40f0:8", ["const:c41600:8", "const:4:8"]]
+ 00c41600 ["CALL", null, ["callee:00c3edc8:8"]]
- 00c3dcc4 bytes f2f5ff97
+ 00c41600 bytes f2f5ff97
- 00c3dcec ["INT_ADD", "register:40f0:8", ["const:c3dcec:8", "const:4:8"]]
- 00c3dcec ["CALL", null, ["callee:00c449cc:8"]]
+ 00c41628 ["INT_ADD", "register:40f0:8", ["const:c41628:8", "const:4:8"]]
+ 00c41628 ["CALL", null, ["callee:00c449cc:8"]]
- 00c3dcec bytes e90c0094
+ 00c41628 bytes e90c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e33c901f7b9e592234b07699a59eef0"></a>

### [`00c3e054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md) → [`00c41990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41990.md) FUN_00c41990

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c419f4",
      "incomplete_value": false,
      "site": "00c419f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e0b8",
      "incomplete_value": false,
      "site": "00c3e0b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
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
      "00c419f4",
      "DATA",
      [
        "storage",
        "00c9a9c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c419f4",
      "DATA",
      [
        "storage",
        "00c9e6e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md#insn-00c3e088) · [`00c3e0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md#insn-00c3e0a8) · [`00c3e0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md#insn-00c3e0ac)
- 新版 [`00c419c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41990.md#insn-00c419c4) · [`00c419e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41990.md#insn-00c419e4) · [`00c419e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41990.md#insn-00c419e8)

~~~diff
- 00c3e088 ["INT_ADD", "register:40f0:8", ["const:c3e088:8", "const:4:8"]]
- 00c3e088 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c419c4 ["INT_ADD", "register:40f0:8", ["const:c419c4:8", "const:4:8"]]
+ 00c419c4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e088 bytes b2740094
+ 00c419c4 bytes ab740094
- 00c3e0a8 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c419e4 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c3e0a8 bytes e8020090
+ 00c419e4 bytes e80200b0
- 00c3e0ac ["COPY", "tmp:0:8", ["const:9c0:8"]]
- 00c3e0ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e0ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e0ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c419e8 ["COPY", "tmp:0:8", ["const:6e0:8"]]
+ 00c419e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c419e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c419e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e0ac bytes 08012791
+ 00c419e8 bytes 08811b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf5da8357497e18b3fee0a3684b20179"></a>

### [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) → [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) FUN_00c41a30

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 10件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 10件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 4件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c41b4c",
      "incomplete_value": false,
      "site": "00c41b64",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e210",
      "incomplete_value": false,
      "site": "00c3e228",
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
            "const:ed5:8"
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
      "definition_site": "00c41b54",
      "incomplete_value": false,
      "site": "00c41b64",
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
            "const:58a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e218",
      "incomplete_value": false,
      "site": "00c3e228",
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
            "const:886:8"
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
      "definition_site": "00c41b5c",
      "incomplete_value": false,
      "site": "00c41b64",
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
      "definition_site": "00c3e220",
      "incomplete_value": false,
      "site": "00c3e228",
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
    "ordinal": 3,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c41b4c",
      "PARAM",
      [
        "storage",
        "002a0ed5",
        null,
        "string"
      ]
    ],
    [
      "00c41b54",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ],
    [
      "00c41b5c",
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
      "00c41b4c",
      "PARAM",
      [
        "storage",
        "002a1b55",
        null,
        "string"
      ]
    ],
    [
      "00c41b54",
      "PARAM",
      [
        "storage",
        "002b358a",
        null,
        "string"
      ]
    ],
    [
      "00c41b5c",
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

- 旧版 [`00c3e228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md#insn-00c3e228) · [`00c3e248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md#insn-00c3e248) · [`00c3e160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md#insn-00c3e160)
- 新版 [`00c41b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md#insn-00c41b64) · [`00c41b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md#insn-00c41b84) · [`00c41a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md#insn-00c41a9c)

~~~diff
- 00c3e228 ["INT_ADD", "register:40f0:8", ["const:c3e228:8", "const:4:8"]]
- 00c3e228 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c41b64 ["INT_ADD", "register:40f0:8", ["const:c41b64:8", "const:4:8"]]
+ 00c41b64 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c3e228 bytes 3eecff97
+ 00c41b64 bytes 3eecff97
- 00c3e248 ["INT_ADD", "register:40f0:8", ["const:c3e248:8", "const:4:8"]]
- 00c3e248 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c41b84 ["INT_ADD", "register:40f0:8", ["const:c41b84:8", "const:4:8"]]
+ 00c41b84 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c3e248 bytes 36ecff97
+ 00c41b84 bytes 36ecff97
- 00c3e160 ["INT_ADD", "register:40f0:8", ["const:c3e160:8", "const:4:8"]]
- 00c3e160 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c41a9c ["INT_ADD", "register:40f0:8", ["const:c41a9c:8", "const:4:8"]]
+ 00c41a9c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e160 bytes 7c740094
+ 00c41a9c bytes 75740094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-743a202a743702b45b1b6125b0866b2c"></a>

### [`00c3e250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md) → [`00c41b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41b8c.md) FUN_00c41b8c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41c14",
      "incomplete_value": false,
      "site": "00c41c14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e2d8",
      "incomplete_value": false,
      "site": "00c3e2d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:aa0:8"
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
      "00c41c14",
      "DATA",
      [
        "storage",
        "00c9aaa0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c41c14",
      "DATA",
      [
        "storage",
        "00c9e7c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md#insn-00c3e2a8) · [`00c3e2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md#insn-00c3e2c8) · [`00c3e2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md#insn-00c3e2cc)
- 新版 [`00c41be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41b8c.md#insn-00c41be4) · [`00c41c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41b8c.md#insn-00c41c04) · [`00c41c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41b8c.md#insn-00c41c08)

~~~diff
- 00c3e2a8 ["INT_ADD", "register:40f0:8", ["const:c3e2a8:8", "const:4:8"]]
- 00c3e2a8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c41be4 ["INT_ADD", "register:40f0:8", ["const:c41be4:8", "const:4:8"]]
+ 00c41be4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e2a8 bytes 2a740094
+ 00c41be4 bytes 23740094
- 00c3e2c8 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c41c04 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c3e2c8 bytes e8020090
+ 00c41c04 bytes e80200b0
- 00c3e2cc ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 00c3e2cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e2cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e2cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c41c08 ["COPY", "tmp:0:8", ["const:7c0:8"]]
+ 00c41c08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c41c08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c41c08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e2cc bytes 08812a91
+ 00c41c08 bytes 08011f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e767463d982b5be7b2a27a11f3838de"></a>

### [`00c3e524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md) → [`00c41e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41e60.md) FUN_00c41e60

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41ec4",
      "incomplete_value": false,
      "site": "00c41ec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e588",
      "incomplete_value": false,
      "site": "00c3e588",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c41ee8",
      "incomplete_value": false,
      "site": "00c41ee8",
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
            "const:e37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e5ac",
      "incomplete_value": false,
      "site": "00c3e5ac",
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
            "const:124:8"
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
      "00c41ec4",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41ee8",
      "DATA",
      [
        "storage",
        "002bb124",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c41ec4",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41ee8",
      "DATA",
      [
        "storage",
        "002bbe37",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md#insn-00c3e558) · [`00c3e578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md#insn-00c3e578) · [`00c3e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md#insn-00c3e57c)
- 新版 [`00c41e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41e60.md#insn-00c41e94) · [`00c41eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41e60.md#insn-00c41eb4) · [`00c41eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41e60.md#insn-00c41eb8)

~~~diff
- 00c3e558 ["INT_ADD", "register:40f0:8", ["const:c3e558:8", "const:4:8"]]
- 00c3e558 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c41e94 ["INT_ADD", "register:40f0:8", ["const:c41e94:8", "const:4:8"]]
+ 00c41e94 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e558 bytes 7e730094
+ 00c41e94 bytes 77730094
- 00c3e578 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c41eb4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3e578 bytes c80200d0
+ 00c41eb4 bytes c80200f0
- 00c3e57c ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3e57c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e57c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e57c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c41eb8 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c41eb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c41eb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c41eb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e57c bytes 08012291
+ 00c41eb8 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3cdc10085d589285fdf259ad186977d5"></a>

### [`00c3e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md) → [`00c41f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41f10.md) FUN_00c41f10

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41f74",
      "incomplete_value": false,
      "site": "00c41f74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e638",
      "incomplete_value": false,
      "site": "00c3e638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c41f98",
      "incomplete_value": false,
      "site": "00c41f98",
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
            "const:583:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e65c",
      "incomplete_value": false,
      "site": "00c3e65c",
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
            "const:8c1:8"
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
      "00c41f74",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41f98",
      "DATA",
      [
        "storage",
        "002b18c1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c41f74",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c41f98",
      "DATA",
      [
        "storage",
        "002b2583",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md#insn-00c3e608) · [`00c3e628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md#insn-00c3e628) · [`00c3e62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md#insn-00c3e62c)
- 新版 [`00c41f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41f10.md#insn-00c41f44) · [`00c41f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41f10.md#insn-00c41f64) · [`00c41f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41f10.md#insn-00c41f68)

~~~diff
- 00c3e608 ["INT_ADD", "register:40f0:8", ["const:c3e608:8", "const:4:8"]]
- 00c3e608 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c41f44 ["INT_ADD", "register:40f0:8", ["const:c41f44:8", "const:4:8"]]
+ 00c41f44 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e608 bytes 52730094
+ 00c41f44 bytes 4b730094
- 00c3e628 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c41f64 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3e628 bytes c80200d0
+ 00c41f64 bytes c80200f0
- 00c3e62c ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3e62c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e62c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e62c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c41f68 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c41f68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c41f68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c41f68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e62c bytes 08012291
+ 00c41f68 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91bb9fc3700a4c80fb7ad1237c0f1d05"></a>

### [`00c3e684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md) → [`00c41fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41fc0.md) FUN_00c41fc0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42024",
      "incomplete_value": false,
      "site": "00c42024",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e6e8",
      "incomplete_value": false,
      "site": "00c3e6e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c42048",
      "incomplete_value": false,
      "site": "00c42048",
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
            "const:ade:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e70c",
      "incomplete_value": false,
      "site": "00c3e70c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:e5e:8"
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
      "00c42024",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42048",
      "DATA",
      [
        "storage",
        "0029fe5e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c42024",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42048",
      "DATA",
      [
        "storage",
        "002a0ade",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md#insn-00c3e6b8) · [`00c3e6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md#insn-00c3e6d8) · [`00c3e6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md#insn-00c3e6dc)
- 新版 [`00c41ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41fc0.md#insn-00c41ff4) · [`00c42014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41fc0.md#insn-00c42014) · [`00c42018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41fc0.md#insn-00c42018)

~~~diff
- 00c3e6b8 ["INT_ADD", "register:40f0:8", ["const:c3e6b8:8", "const:4:8"]]
- 00c3e6b8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c41ff4 ["INT_ADD", "register:40f0:8", ["const:c41ff4:8", "const:4:8"]]
+ 00c41ff4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e6b8 bytes 26730094
+ 00c41ff4 bytes 1f730094
- 00c3e6d8 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42014 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3e6d8 bytes c80200d0
+ 00c42014 bytes c80200d0
- 00c3e6dc ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3e6dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e6dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e6dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42018 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c42018 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42018 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42018 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e6dc bytes 08012291
+ 00c42018 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74ebfe00a41bcd2a5119b3d7daff3777"></a>

### [`00c3e734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md) → [`00c42070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42070.md) FUN_00c42070

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c420d4",
      "incomplete_value": false,
      "site": "00c420d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e798",
      "incomplete_value": false,
      "site": "00c3e798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c420f8",
      "incomplete_value": false,
      "site": "00c420f8",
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
            "const:57c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e7bc",
      "incomplete_value": false,
      "site": "00c3e7bc",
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
            "const:878:8"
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
      "00c420d4",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c420f8",
      "DATA",
      [
        "storage",
        "002b2878",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c420d4",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c420f8",
      "DATA",
      [
        "storage",
        "002b357c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md#insn-00c3e768) · [`00c3e788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md#insn-00c3e788) · [`00c3e78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md#insn-00c3e78c)
- 新版 [`00c420a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42070.md#insn-00c420a4) · [`00c420c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42070.md#insn-00c420c4) · [`00c420c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42070.md#insn-00c420c8)

~~~diff
- 00c3e768 ["INT_ADD", "register:40f0:8", ["const:c3e768:8", "const:4:8"]]
- 00c3e768 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c420a4 ["INT_ADD", "register:40f0:8", ["const:c420a4:8", "const:4:8"]]
+ 00c420a4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e768 bytes fa720094
+ 00c420a4 bytes f3720094
- 00c3e788 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c420c4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3e788 bytes c80200d0
+ 00c420c4 bytes c80200d0
- 00c3e78c ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3e78c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e78c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e78c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c420c8 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c420c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c420c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c420c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e78c bytes 08012291
+ 00c420c8 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ca3cc4ab923ba084a0eceb89830d867"></a>

### [`00c3e7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md) → [`00c42120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42120.md) FUN_00c42120

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42184",
      "incomplete_value": false,
      "site": "00c42184",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e848",
      "incomplete_value": false,
      "site": "00c3e848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c421a8",
      "incomplete_value": false,
      "site": "00c421a8",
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
            "const:67c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e86c",
      "incomplete_value": false,
      "site": "00c3e86c",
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
            "const:a1d:8"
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
      "00c42184",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c421a8",
      "DATA",
      [
        "storage",
        "002a9a1d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c42184",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c421a8",
      "DATA",
      [
        "storage",
        "002aa67c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md#insn-00c3e818) · [`00c3e838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md#insn-00c3e838) · [`00c3e83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md#insn-00c3e83c)
- 新版 [`00c42154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42120.md#insn-00c42154) · [`00c42174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42120.md#insn-00c42174) · [`00c42178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42120.md#insn-00c42178)

~~~diff
- 00c3e818 ["INT_ADD", "register:40f0:8", ["const:c3e818:8", "const:4:8"]]
- 00c3e818 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c42154 ["INT_ADD", "register:40f0:8", ["const:c42154:8", "const:4:8"]]
+ 00c42154 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3e818 bytes ce720094
+ 00c42154 bytes c7720094
- 00c3e838 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42174 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3e838 bytes c80200d0
+ 00c42174 bytes c80200d0
- 00c3e83c ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3e83c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e83c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e83c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42178 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c42178 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42178 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42178 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e83c bytes 08012291
+ 00c42178 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62997106bb23094aa473e2afa36179a3"></a>

### [`00c3ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md) → [`00c42380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42380.md) FUN_00c42380

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c423e4",
      "incomplete_value": false,
      "site": "00c423e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3eaa8",
      "incomplete_value": false,
      "site": "00c3eaa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c42408",
      "incomplete_value": false,
      "site": "00c42408",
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
            "const:b90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3eacc",
      "incomplete_value": false,
      "site": "00c3eacc",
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
            "const:e5c:8"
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
      "00c423e4",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42408",
      "DATA",
      [
        "storage",
        "002b9e5c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c423e4",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42408",
      "DATA",
      [
        "storage",
        "002bab90",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ea78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md#insn-00c3ea78) · [`00c3ea98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md#insn-00c3ea98) · [`00c3ea9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md#insn-00c3ea9c)
- 新版 [`00c423b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42380.md#insn-00c423b4) · [`00c423d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42380.md#insn-00c423d4) · [`00c423d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42380.md#insn-00c423d8)

~~~diff
- 00c3ea78 ["INT_ADD", "register:40f0:8", ["const:c3ea78:8", "const:4:8"]]
- 00c3ea78 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c423b4 ["INT_ADD", "register:40f0:8", ["const:c423b4:8", "const:4:8"]]
+ 00c423b4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3ea78 bytes 36720094
+ 00c423b4 bytes 2f720094
- 00c3ea98 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c423d4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3ea98 bytes c80200d0
+ 00c423d4 bytes c80200d0
- 00c3ea9c ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3ea9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ea9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ea9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c423d8 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c423d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c423d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c423d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ea9c bytes 08012291
+ 00c423d8 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4021bfdb34de5bef2cdda635926f2cf9"></a>

### [`00c3eaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md) → [`00c42430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42430.md) FUN_00c42430

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42498",
      "incomplete_value": false,
      "site": "00c42498",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:620:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3eb5c",
      "incomplete_value": false,
      "site": "00c3eb5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:900:8"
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
      "00c42498",
      "DATA",
      [
        "storage",
        "00c98900",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42498",
      "DATA",
      [
        "storage",
        "00c9c620",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3eb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md#insn-00c3eb2c) · [`00c3eb4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md#insn-00c3eb4c) · [`00c3eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md#insn-00c3eb50)
- 新版 [`00c42468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42430.md#insn-00c42468) · [`00c42488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42430.md#insn-00c42488) · [`00c4248c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42430.md#insn-00c4248c)

~~~diff
- 00c3eb2c ["INT_ADD", "register:40f0:8", ["const:c3eb2c:8", "const:4:8"]]
- 00c3eb2c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c42468 ["INT_ADD", "register:40f0:8", ["const:c42468:8", "const:4:8"]]
+ 00c42468 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3eb2c bytes 09720094
+ 00c42468 bytes 02720094
- 00c3eb4c ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42488 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3eb4c bytes c80200d0
+ 00c42488 bytes c80200d0
- 00c3eb50 ["COPY", "tmp:0:8", ["const:900:8"]]
- 00c3eb50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3eb50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3eb50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4248c ["COPY", "tmp:0:8", ["const:620:8"]]
+ 00c4248c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4248c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4248c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3eb50 bytes 08012491
+ 00c4248c bytes 08811891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d1ec28b979d4221f01a16bd4fa11333"></a>

### [`00c3eb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md) → [`00c424d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c424d8.md) FUN_00c424d8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4253c",
      "incomplete_value": false,
      "site": "00c4253c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ec00",
      "incomplete_value": false,
      "site": "00c3ec00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c42560",
      "incomplete_value": false,
      "site": "00c42560",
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
            "const:58c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ec24",
      "incomplete_value": false,
      "site": "00c3ec24",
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
            "const:8d5:8"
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
      "00c4253c",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42560",
      "DATA",
      [
        "storage",
        "002b08d5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4253c",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42560",
      "DATA",
      [
        "storage",
        "002b158c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ebd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md#insn-00c3ebd0) · [`00c3ebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md#insn-00c3ebf0) · [`00c3ebf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md#insn-00c3ebf4)
- 新版 [`00c4250c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c424d8.md#insn-00c4250c) · [`00c4252c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c424d8.md#insn-00c4252c) · [`00c42530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c424d8.md#insn-00c42530)

~~~diff
- 00c3ebd0 ["INT_ADD", "register:40f0:8", ["const:c3ebd0:8", "const:4:8"]]
- 00c3ebd0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4250c ["INT_ADD", "register:40f0:8", ["const:c4250c:8", "const:4:8"]]
+ 00c4250c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3ebd0 bytes e0710094
+ 00c4250c bytes d9710094
- 00c3ebf0 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c4252c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3ebf0 bytes c80200d0
+ 00c4252c bytes c80200d0
- 00c3ebf4 ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3ebf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ebf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ebf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42530 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c42530 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42530 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42530 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ebf4 bytes 08012291
+ 00c42530 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78e7740bb9a059f660ff4a4a34dd789a"></a>

### [`00c3ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md) → [`00c42588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42588.md) FUN_00c42588

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c425ec",
      "incomplete_value": false,
      "site": "00c425ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ecb0",
      "incomplete_value": false,
      "site": "00c3ecb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c42610",
      "incomplete_value": false,
      "site": "00c42610",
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
            "const:b6a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ecd4",
      "incomplete_value": false,
      "site": "00c3ecd4",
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
            "const:e9e:8"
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
      "00c425ec",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42610",
      "DATA",
      [
        "storage",
        "002c0e9e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c425ec",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42610",
      "DATA",
      [
        "storage",
        "002c1b6a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ec80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md#insn-00c3ec80) · [`00c3eca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md#insn-00c3eca0) · [`00c3eca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md#insn-00c3eca4)
- 新版 [`00c425bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42588.md#insn-00c425bc) · [`00c425dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42588.md#insn-00c425dc) · [`00c425e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42588.md#insn-00c425e0)

~~~diff
- 00c3ec80 ["INT_ADD", "register:40f0:8", ["const:c3ec80:8", "const:4:8"]]
- 00c3ec80 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c425bc ["INT_ADD", "register:40f0:8", ["const:c425bc:8", "const:4:8"]]
+ 00c425bc ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3ec80 bytes b4710094
+ 00c425bc bytes ad710094
- 00c3eca0 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c425dc ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3eca0 bytes c80200d0
+ 00c425dc bytes c80200d0
- 00c3eca4 ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3eca4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3eca4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3eca4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c425e0 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c425e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c425e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c425e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3eca4 bytes 08012291
+ 00c425e0 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bea110fe7853d8e71222968fa39f9b1"></a>

### [`00c3ecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md) → [`00c42638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42638.md) FUN_00c42638

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.70% / 新版 90.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4269c",
      "incomplete_value": false,
      "site": "00c4269c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ed60",
      "incomplete_value": false,
      "site": "00c3ed60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c426c0",
      "incomplete_value": false,
      "site": "00c426c0",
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
            "const:66b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ed84",
      "incomplete_value": false,
      "site": "00c3ed84",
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
            "const:a0c:8"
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
      "00c4269c",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c426c0",
      "DATA",
      [
        "storage",
        "002a8a0c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4269c",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c426c0",
      "DATA",
      [
        "storage",
        "002a966b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ed30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md#insn-00c3ed30) · [`00c3ed50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md#insn-00c3ed50) · [`00c3ed54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md#insn-00c3ed54)
- 新版 [`00c4266c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42638.md#insn-00c4266c) · [`00c4268c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42638.md#insn-00c4268c) · [`00c42690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42638.md#insn-00c42690)

~~~diff
- 00c3ed30 ["INT_ADD", "register:40f0:8", ["const:c3ed30:8", "const:4:8"]]
- 00c3ed30 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4266c ["INT_ADD", "register:40f0:8", ["const:c4266c:8", "const:4:8"]]
+ 00c4266c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3ed30 bytes 88710094
+ 00c4266c bytes 81710094
- 00c3ed50 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c4268c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3ed50 bytes c80200d0
+ 00c4268c bytes c80200d0
- 00c3ed54 ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3ed54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ed54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ed54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42690 ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c42690 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42690 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42690 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ed54 bytes 08012291
+ 00c42690 bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-222efbd95544f67490d4943d4aa3c1ac"></a>

### [`00c3eda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md) → [`00c426e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c426e4.md) FUN_00c426e4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42748",
      "incomplete_value": false,
      "site": "00c42748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ee0c",
      "incomplete_value": false,
      "site": "00c3ee0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "definition_site": "00c4276c",
      "incomplete_value": false,
      "site": "00c4276c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:cdb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ee30",
      "incomplete_value": false,
      "site": "00c3ee30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:30:8"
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
      "00c42748",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4276c",
      "DATA",
      [
        "storage",
        "002c2030",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c42748",
      "DATA",
      [
        "storage",
        "00c9c5a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4276c",
      "DATA",
      [
        "storage",
        "002c2cdb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3eddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md#insn-00c3eddc) · [`00c3edfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md#insn-00c3edfc) · [`00c3ee00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md#insn-00c3ee00)
- 新版 [`00c42718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c426e4.md#insn-00c42718) · [`00c42738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c426e4.md#insn-00c42738) · [`00c4273c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c426e4.md#insn-00c4273c)

~~~diff
- 00c3eddc ["INT_ADD", "register:40f0:8", ["const:c3eddc:8", "const:4:8"]]
- 00c3eddc ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c42718 ["INT_ADD", "register:40f0:8", ["const:c42718:8", "const:4:8"]]
+ 00c42718 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3eddc bytes 5d710094
+ 00c42718 bytes 56710094
- 00c3edfc ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42738 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3edfc bytes c80200d0
+ 00c42738 bytes c80200d0
- 00c3ee00 ["COPY", "tmp:0:8", ["const:880:8"]]
- 00c3ee00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ee00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ee00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4273c ["COPY", "tmp:0:8", ["const:5a0:8"]]
+ 00c4273c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4273c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4273c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ee00 bytes 08012291
+ 00c4273c bytes 08811691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddf32ec7aa8b13355777efadb71d29ce"></a>

### [`00c3f144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md) → [`00c42a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42a80.md) FUN_00c42a80

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.68% / 新版 94.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42ae8",
      "incomplete_value": true,
      "site": "00c42af4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:e56:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f1ac",
      "incomplete_value": true,
      "site": "00c3f1b8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:143:8"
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
      "definition_site": "00c42aec",
      "incomplete_value": true,
      "site": "00c42af8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00c3f1b0",
      "incomplete_value": true,
      "site": "00c3f1bc",
      "value": [
        "LOAD",
        "8",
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
      "00c42ae8",
      "READ",
      [
        "storage",
        "002bb143",
        null,
        "string"
      ]
    ],
    [
      "00c42aec",
      "READ",
      [
        "storage",
        "002bb153",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c42ae8",
      "READ",
      [
        "storage",
        "002bbe56",
        null,
        "string"
      ]
    ],
    [
      "00c42aec",
      "READ",
      [
        "storage",
        "002bbe66",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md#insn-00c3f18c) · [`00c3f1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md#insn-00c3f1a4) · [`00c3f1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md#insn-00c3f1dc)
- 新版 [`00c42ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42a80.md#insn-00c42ac8) · [`00c42ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42a80.md#insn-00c42ae0) · [`00c42b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42a80.md#insn-00c42b18)

~~~diff
- 00c3f18c ["INT_ADD", "register:40f0:8", ["const:c3f18c:8", "const:4:8"]]
- 00c3f18c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c42ac8 ["INT_ADD", "register:40f0:8", ["const:c42ac8:8", "const:4:8"]]
+ 00c42ac8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3f18c bytes 91700094
+ 00c42ac8 bytes 8a700094
- 00c3f1a4 ["COPY", "tmp:0:8", ["const:143:8"]]
- 00c3f1a4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c3f1a4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c3f1a4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c42ae0 ["COPY", "tmp:0:8", ["const:e56:8"]]
+ 00c42ae0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c42ae0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c42ae0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c3f1a4 bytes 4a0d0591
+ 00c42ae0 bytes 4a593991
- 00c3f1dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3f1dc ["INT_ADD", "register:40f0:8", ["const:c3f1dc:8", "const:4:8"]]
- 00c3f1dc ["CALLIND", null, ["register:0:8"]]
+ 00c42b18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c42b18 ["INT_ADD", "register:40f0:8", ["const:c42b18:8", "const:4:8"]]
+ 00c42b18 ["CALLIND", null, ["register:0:8"]]
- 00c3f1dc bytes 00013fd6
+ 00c42b18 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1debd728b3a8dcb112455e72bfc5d8df"></a>

### [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) → [`00c42c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md) FUN_00c42c00

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 7件 [`00c3ee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ee58.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 7件 [`00c42794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42794.md) [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c470dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md) [`00c482bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.26% / 新版 96.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42d20",
      "incomplete_value": false,
      "site": "00c42d20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f3e4",
      "incomplete_value": false,
      "site": "00c3f3e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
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
      "00c42d20",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42d2c",
      "DATA",
      [
        "storage",
        "002af754",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c42d20",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c42d2c",
      "DATA",
      [
        "storage",
        "002b040b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md#insn-00c3f3b4) · [`00c3f3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md#insn-00c3f3d4) · [`00c3f3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md#insn-00c3f3d8)
- 新版 [`00c42cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md#insn-00c42cf0) · [`00c42d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md#insn-00c42d10) · [`00c42d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md#insn-00c42d14)

~~~diff
- 00c3f3b4 ["INT_ADD", "register:40f0:8", ["const:c3f3b4:8", "const:4:8"]]
- 00c3f3b4 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c42cf0 ["INT_ADD", "register:40f0:8", ["const:c42cf0:8", "const:4:8"]]
+ 00c42cf0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3f3b4 bytes e76f0094
+ 00c42cf0 bytes e06f0094
- 00c3f3d4 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42d10 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3f3d4 bytes c80200b0
+ 00c42d10 bytes c80200d0
- 00c3f3d8 ["COPY", "tmp:0:8", ["const:970:8"]]
- 00c3f3d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f3d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f3d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42d14 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00c42d14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42d14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42d14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3f3d8 bytes 08c12591
+ 00c42d14 bytes 08411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09d9fa2fd287b7047d36ba0c424e51db"></a>

### [`00c3f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md) → [`00c42e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42e2c.md) FUN_00c42e2c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c42e90",
      "incomplete_value": false,
      "site": "00c42e90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f554",
      "incomplete_value": false,
      "site": "00c3f554",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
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
      "00c42e90",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42e90",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md#insn-00c3f524) · [`00c3f544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md#insn-00c3f544) · [`00c3f548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md#insn-00c3f548)
- 新版 [`00c42e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42e2c.md#insn-00c42e60) · [`00c42e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42e2c.md#insn-00c42e80) · [`00c42e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42e2c.md#insn-00c42e84)

~~~diff
- 00c3f524 ["INT_ADD", "register:40f0:8", ["const:c3f524:8", "const:4:8"]]
- 00c3f524 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c42e60 ["INT_ADD", "register:40f0:8", ["const:c42e60:8", "const:4:8"]]
+ 00c42e60 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3f524 bytes 8b6f0094
+ 00c42e60 bytes 846f0094
- 00c3f544 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42e80 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3f544 bytes c80200b0
+ 00c42e80 bytes c80200d0
- 00c3f548 ["COPY", "tmp:0:8", ["const:970:8"]]
- 00c3f548 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f548 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f548 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42e84 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00c42e84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42e84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42e84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3f548 bytes 08c12591
+ 00c42e84 bytes 08411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a2ef56d60f944a3dfcf77f41e75a423"></a>

### [`00c3f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md) → [`00c430a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c430a4.md) FUN_00c430a4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 4件 [`00c40348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) · 呼出先 4件 [`00c43c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43c84.md) [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.74% / 新版 96.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c431a8",
      "incomplete_value": false,
      "site": "00c431b4",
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
            "const:a7e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f86c",
      "incomplete_value": false,
      "site": "00c3f878",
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
            "const:d6b:8"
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
      "00c4318c",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c431b4",
      "DATA",
      [
        "storage",
        "002b8d6b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c4318c",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c431b4",
      "DATA",
      [
        "storage",
        "002b9a7e",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md#insn-00c3f7c0) · [`00c3f810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md#insn-00c3f810) · [`00c3f840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md#insn-00c3f840)
- 新版 [`00c430fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c430a4.md#insn-00c430fc) · [`00c4314c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c430a4.md#insn-00c4314c) · [`00c4317c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c430a4.md#insn-00c4317c)

~~~diff
- 00c3f7c0 ["INT_ADD", "register:40f0:8", ["const:c3f7c0:8", "const:4:8"]]
- 00c3f7c0 ["CALL", null, ["callee:00c43c84:8"]]
+ 00c430fc ["INT_ADD", "register:40f0:8", ["const:c430fc:8", "const:4:8"]]
+ 00c430fc ["CALL", null, ["callee:00c43c84:8"]]
- 00c3f7c0 bytes e2020094
+ 00c430fc bytes e2020094
- 00c3f810 ["INT_ADD", "register:40f0:8", ["const:c3f810:8", "const:4:8"]]
- 00c3f810 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4314c ["INT_ADD", "register:40f0:8", ["const:c4314c:8", "const:4:8"]]
+ 00c4314c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3f810 bytes d06e0094
+ 00c4314c bytes c96e0094
- 00c3f840 ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c4317c ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c3f840 bytes c90200b0
+ 00c4317c bytes c90200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c09fd1fafdf56b0e8a1dd063ea2e6d24"></a>

### [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) → [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) FUN_00c43214

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 5件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) · 呼出先 8件 [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 5件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c482bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md) [`00c503fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md) [`00c53238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md) · 呼出先 8件 [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.02% / 新版 99.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43694",
      "incomplete_value": false,
      "site": "00c43694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:520:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3fd58",
      "incomplete_value": false,
      "site": "00c3fd58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "ordinal": 59,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c43428",
      "DATA",
      [
        "storage",
        "00c9a790",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43694",
      "DATA",
      [
        "storage",
        "00c9a800",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43428",
      "DATA",
      [
        "storage",
        "00c9e4b0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43694",
      "DATA",
      [
        "storage",
        "00c9e520",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md#insn-00c3f94c) · [`00c3f958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md#insn-00c3f958) · [`00c3f960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md#insn-00c3f960)
- 新版 [`00c43288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md#insn-00c43288) · [`00c43294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md#insn-00c43294) · [`00c4329c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md#insn-00c4329c)

~~~diff
- 00c3f94c ["INT_ADD", "register:40f0:8", ["const:c3f94c:8", "const:4:8"]]
- 00c3f94c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c43288 ["INT_ADD", "register:40f0:8", ["const:c43288:8", "const:4:8"]]
+ 00c43288 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3f94c bytes a16e0094
+ 00c43288 bytes 9a6e0094
- 00c3f958 ["INT_ADD", "register:40f0:8", ["const:c3f958:8", "const:4:8"]]
- 00c3f958 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c43294 ["INT_ADD", "register:40f0:8", ["const:c43294:8", "const:4:8"]]
+ 00c43294 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c3f958 bytes c6720094
+ 00c43294 bytes bf720094
- 00c3f960 ["INT_ADD", "register:40f0:8", ["const:c3f960:8", "const:4:8"]]
- 00c3f960 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4329c ["INT_ADD", "register:40f0:8", ["const:c4329c:8", "const:4:8"]]
+ 00c4329c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3f960 bytes 7c6e0094
+ 00c4329c bytes 756e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a6f06b5bf9753bab5f2b6588fbd66d3"></a>

### [`00c3fda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md) → [`00c436e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c436e4.md) FUN_00c436e4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c482bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4374c",
      "incomplete_value": false,
      "site": "00c4374c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3fe10",
      "incomplete_value": false,
      "site": "00c3fe10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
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
      "00c4374c",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4374c",
      "DATA",
      [
        "storage",
        "00c9e590",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3fde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md#insn-00c3fde0) · [`00c3fe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md#insn-00c3fe00) · [`00c3fe04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md#insn-00c3fe04)
- 新版 [`00c4371c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c436e4.md#insn-00c4371c) · [`00c4373c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c436e4.md#insn-00c4373c) · [`00c43740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c436e4.md#insn-00c43740)

~~~diff
- 00c3fde0 ["INT_ADD", "register:40f0:8", ["const:c3fde0:8", "const:4:8"]]
- 00c3fde0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4371c ["INT_ADD", "register:40f0:8", ["const:c4371c:8", "const:4:8"]]
+ 00c4371c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3fde0 bytes 5c6d0094
+ 00c4371c bytes 556d0094
- 00c3fe00 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c4373c ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c3fe00 bytes c80200f0
+ 00c4373c bytes c80200f0
- 00c3fe04 ["COPY", "tmp:0:8", ["const:870:8"]]
- 00c3fe04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3fe04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3fe04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c43740 ["COPY", "tmp:0:8", ["const:590:8"]]
+ 00c43740 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43740 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43740 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3fe04 bytes 08c12191
+ 00c43740 bytes 08411691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0adf735c10266124d3b921b92f891029"></a>

### [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) → [`00c4378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md) FUN_00c4378c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 4件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) · 呼出先 7件 [`00c40c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md) [`00c40d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 4件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md) · 呼出先 7件 [`00c445c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c445c0.md) [`00c44698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44698.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.34% / 新版 98.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c439f8",
      "incomplete_value": false,
      "site": "00c439f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c400bc",
      "incomplete_value": false,
      "site": "00c400bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:a50:8"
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
      "00c438e0",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c439f8",
      "DATA",
      [
        "storage",
        "00c98a50",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43ad8",
      "PARAM",
      [
        "storage",
        "002a1d8c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c438e0",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c439f8",
      "DATA",
      [
        "storage",
        "00c9c770",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43ad8",
      "PARAM",
      [
        "storage",
        "002a2a0c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ff74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md#insn-00c3ff74) · [`00c3ff94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md#insn-00c3ff94) · [`00c3ff98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md#insn-00c3ff98)
- 新版 [`00c438b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md#insn-00c438b0) · [`00c438d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md#insn-00c438d0) · [`00c438d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md#insn-00c438d4)

~~~diff
- 00c3ff74 ["INT_ADD", "register:40f0:8", ["const:c3ff74:8", "const:4:8"]]
- 00c3ff74 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c438b0 ["INT_ADD", "register:40f0:8", ["const:c438b0:8", "const:4:8"]]
+ 00c438b0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3ff74 bytes f76c0094
+ 00c438b0 bytes f06c0094
- 00c3ff94 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c438d0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c3ff94 bytes c80200b0
+ 00c438d0 bytes c80200b0
- 00c3ff98 ["COPY", "tmp:0:8", ["const:970:8"]]
- 00c3ff98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ff98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ff98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c438d4 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00c438d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c438d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c438d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ff98 bytes 08c12591
+ 00c438d4 bytes 08411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2854523e7e73d2b966927ed9303c262a"></a>

### [`00c40214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md) → [`00c43b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43b50.md) FUN_00c43b50

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) · 呼出先 3件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 3件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md) · 呼出先 3件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43c2c",
      "incomplete_value": false,
      "site": "00c43c2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c402f0",
      "incomplete_value": false,
      "site": "00c402f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:370:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43c4c",
      "incomplete_value": false,
      "site": "00c43c4c",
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
            "const:229:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c40310",
      "incomplete_value": false,
      "site": "00c40310",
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
            "const:572:8"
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
      "00c43c2c",
      "DATA",
      [
        "storage",
        "00c99370",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43c4c",
      "DATA",
      [
        "storage",
        "002ae572",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c43c2c",
      "DATA",
      [
        "storage",
        "00c9d090",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43c4c",
      "DATA",
      [
        "storage",
        "002af229",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md#insn-00c40274) · [`00c402bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md#insn-00c402bc) · [`00c402e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md#insn-00c402e0)
- 新版 [`00c43bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43b50.md#insn-00c43bb0) · [`00c43bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43b50.md#insn-00c43bf8) · [`00c43c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43b50.md#insn-00c43c1c)

~~~diff
- 00c40274 ["INT_ADD", "register:40f0:8", ["const:c40274:8", "const:4:8"]]
- 00c40274 ["CALL", null, ["callee:00c449cc:8"]]
+ 00c43bb0 ["INT_ADD", "register:40f0:8", ["const:c43bb0:8", "const:4:8"]]
+ 00c43bb0 ["CALL", null, ["callee:00c449cc:8"]]
- 00c40274 bytes 87030094
+ 00c43bb0 bytes 87030094
- 00c402bc ["INT_ADD", "register:40f0:8", ["const:c402bc:8", "const:4:8"]]
- 00c402bc ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c43bf8 ["INT_ADD", "register:40f0:8", ["const:c43bf8:8", "const:4:8"]]
+ 00c43bf8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c402bc bytes 256c0094
+ 00c43bf8 bytes 1e6c0094
- 00c402e0 ["COPY", "register:4050:8", ["const:c99000:8"]]
+ 00c43c1c ["COPY", "register:4050:8", ["const:c9d000:8"]]
- 00c402e0 bytes ca0200b0
+ 00c43c1c bytes ca0200d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c68749a35e72f826b330cb279e668b27"></a>

### [`00c40348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md) → [`00c43c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43c84.md) FUN_00c43c84

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) · 呼出先 6件 [`00c4d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d53c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)
- 新版 呼出元 3件 [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c430a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c430a4.md) [`00c50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md) · 呼出先 6件 [`00c50e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50e78.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.91% / 新版 98.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43ea8",
      "incomplete_value": false,
      "site": "00c43eac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4056c",
      "incomplete_value": false,
      "site": "00c40570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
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
      "00c43eac",
      "DATA",
      [
        "storage",
        "00c9a3a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43eac",
      "DATA",
      [
        "storage",
        "00c9e0c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md#insn-00c40514) · [`00c40568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md#insn-00c40568) · [`00c4056c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md#insn-00c4056c)
- 新版 [`00c43e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43c84.md#insn-00c43e50) · [`00c43ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43c84.md#insn-00c43ea4) · [`00c43ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43c84.md#insn-00c43ea8)

~~~diff
- 00c40514 ["INT_ADD", "register:40f0:8", ["const:c40514:8", "const:4:8"]]
- 00c40514 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c43e50 ["INT_ADD", "register:40f0:8", ["const:c43e50:8", "const:4:8"]]
+ 00c43e50 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c40514 bytes 8f6b0094
+ 00c43e50 bytes 886b0094
- 00c40568 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c43ea4 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c40568 bytes c80200d0
+ 00c43ea4 bytes c80200f0
- 00c4056c ["COPY", "tmp:0:8", ["const:3a0:8"]]
- 00c4056c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4056c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4056c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c43ea8 ["COPY", "tmp:0:8", ["const:c0:8"]]
+ 00c43ea8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43ea8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43ea8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4056c bytes 08810e91
+ 00c43ea8 bytes 08010391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcd9daebe916d5dccd9c3007a8680660"></a>

### [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) → [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) FUN_00c43f60

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md) · 呼出先 13件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c3ee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ee58.md) [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md)
- 新版 呼出元 2件 [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c430a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c430a4.md) · 呼出先 13件 [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c42794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42794.md) [`00c42c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md) [`00c4b170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.10% / 新版 98.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c441a8",
      "incomplete_value": false,
      "site": "00c441a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4086c",
      "incomplete_value": false,
      "site": "00c4086c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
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
      "definition_site": "00c44410",
      "incomplete_value": false,
      "site": "00c44410",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c40ad4",
      "incomplete_value": false,
      "site": "00c40ad4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
      ]
    },
    "ordinal": 58,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c440ec",
      "DATA",
      [
        "storage",
        "00c9a428",
        null,
        "undefined *"
      ]
    ],
    [
      "00c441a8",
      "DATA",
      [
        "storage",
        "00c9a5d0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44298",
      "DATA",
      [
        "storage",
        "00c9a6b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c440ec",
      "DATA",
      [
        "storage",
        "00c9e148",
        null,
        "undefined *"
      ]
    ],
    [
      "00c441a8",
      "DATA",
      [
        "storage",
        "00c9e2f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44298",
      "DATA",
      [
        "storage",
        "00c9e3d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md#insn-00c40658) · [`00c406dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md#insn-00c406dc) · [`00c406fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md#insn-00c406fc)
- 新版 [`00c43f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md#insn-00c43f94) · [`00c44018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md#insn-00c44018) · [`00c44038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md#insn-00c44038)

~~~diff
- 00c40658 ["INT_ADD", "register:40f0:8", ["const:c40658:8", "const:4:8"]]
- 00c40658 ["CALL", null, ["callee:00c42794:8"]]
+ 00c43f94 ["INT_ADD", "register:40f0:8", ["const:c43f94:8", "const:4:8"]]
+ 00c43f94 ["CALL", null, ["callee:00c42794:8"]]
- 00c40658 bytes 00faff97
+ 00c43f94 bytes 00faff97
- 00c406dc ["INT_ADD", "register:40f0:8", ["const:c406dc:8", "const:4:8"]]
- 00c406dc ["CALL", null, ["callee:00c42c00:8"]]
+ 00c44018 ["INT_ADD", "register:40f0:8", ["const:c44018:8", "const:4:8"]]
+ 00c44018 ["CALL", null, ["callee:00c42c00:8"]]
- 00c406dc bytes fafaff97
+ 00c44018 bytes fafaff97
- 00c406fc ["INT_ADD", "register:40f0:8", ["const:c406fc:8", "const:4:8"]]
- 00c406fc ["CALL", null, ["callee:00c4b170:8"]]
+ 00c44038 ["INT_ADD", "register:40f0:8", ["const:c44038:8", "const:4:8"]]
+ 00c44038 ["CALL", null, ["callee:00c4b170:8"]]
- 00c406fc bytes 4e1c0094
+ 00c44038 bytes 4e1c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60853f3ae0d100dd8ba3e0763f834223"></a>

### [`00c40be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md) → [`00c44520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44520.md) FUN_00c44520

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c44584",
      "incomplete_value": false,
      "site": "00c44584",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c40c48",
      "incomplete_value": false,
      "site": "00c40c48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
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
      "00c44584",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c44584",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md#insn-00c40c18) · [`00c40c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md#insn-00c40c38) · [`00c40c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md#insn-00c40c3c)
- 新版 [`00c44554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44520.md#insn-00c44554) · [`00c44574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44520.md#insn-00c44574) · [`00c44578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44520.md#insn-00c44578)

~~~diff
- 00c40c18 ["INT_ADD", "register:40f0:8", ["const:c40c18:8", "const:4:8"]]
- 00c40c18 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c44554 ["INT_ADD", "register:40f0:8", ["const:c44554:8", "const:4:8"]]
+ 00c44554 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c40c18 bytes ce690094
+ 00c44554 bytes c7690094
- 00c40c38 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c44574 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c40c38 bytes c8020090
+ 00c44574 bytes c8020090
- 00c40c3c ["COPY", "tmp:0:8", ["const:970:8"]]
- 00c40c3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c40c3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c40c3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c44578 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00c44578 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c44578 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c44578 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c40c3c bytes 08c12591
+ 00c44578 bytes 08411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a6786e44317d06f560fee125a1f553c"></a>

### [`00c40d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md) → [`00c44698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44698.md) FUN_00c44698

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c4378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c44704",
      "incomplete_value": false,
      "site": "00c44704",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c40dc8",
      "incomplete_value": false,
      "site": "00c40dc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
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
      "00c44704",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c44704",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md#insn-00c40d90) · [`00c40db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md#insn-00c40db8) · [`00c40dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md#insn-00c40dbc)
- 新版 [`00c446cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44698.md#insn-00c446cc) · [`00c446f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44698.md#insn-00c446f4) · [`00c446f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44698.md#insn-00c446f8)

~~~diff
- 00c40d90 ["INT_ADD", "register:40f0:8", ["const:c40d90:8", "const:4:8"]]
- 00c40d90 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c446cc ["INT_ADD", "register:40f0:8", ["const:c446cc:8", "const:4:8"]]
+ 00c446cc ["CALL", null, ["callee:00c5ec70:8"]]
- 00c40d90 bytes 70690094
+ 00c446cc bytes 69690094
- 00c40db8 ["INT_ADD", "register:40f0:8", ["const:c40db8:8", "const:4:8"]]
- 00c40db8 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c446f4 ["INT_ADD", "register:40f0:8", ["const:c446f4:8", "const:4:8"]]
+ 00c446f4 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c40db8 bytes 56610094
+ 00c446f4 bytes 4f610094
- 00c40dbc ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c446f8 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c40dbc bytes c9020090
+ 00c446f8 bytes c9020090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9080d155e9b653a1d2ff2cf57cf8220"></a>

### [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) → [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) FUN_00c449cc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 14件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c40214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md) · 呼出先 42件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md)
- 新版 呼出元 14件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) [`00c43b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43b50.md) · 呼出先 42件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c3ed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ed68.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c418b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c418b8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 98.24% / 新版 98.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c45160",
      "incomplete_value": false,
      "site": "00c45160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c41824",
      "incomplete_value": false,
      "site": "00c41824",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c455a0",
      "incomplete_value": false,
      "site": "00c455a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c41c64",
      "incomplete_value": false,
      "site": "00c41c64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:370:8"
          ]
        ]
      ]
    },
    "ordinal": 105,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c45c4c",
      "incomplete_value": false,
      "site": "00c45c4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42310",
      "incomplete_value": false,
      "site": "00c42310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:b50:8"
          ]
        ]
      ]
    },
    "ordinal": 164,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c44aa0",
      "READ",
      [
        "storage",
        "00c98c90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c44ab0",
      "READ",
      [
        "storage",
        "00c98c91",
        null,
        "undefined1"
      ]
    ],
    [
      "00c44adc",
      "READ",
      [
        "storage",
        "00c98ca0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c44aa0",
      "READ",
      [
        "storage",
        "00c9c9b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c44ab0",
      "READ",
      [
        "storage",
        "00c9c9b1",
        null,
        "undefined1"
      ]
    ],
    [
      "00c44adc",
      "READ",
      [
        "storage",
        "00c9c9c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c41548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md#insn-00c41548) · [`00c415a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md#insn-00c415a8) · [`00c41b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md#insn-00c41b4c)
- 新版 [`00c44e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md#insn-00c44e84) · [`00c44ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md#insn-00c44ee4) · [`00c45488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md#insn-00c45488)

~~~diff
- 00c41548 ["INT_ADD", "register:40f0:8", ["const:c41548:8", "const:4:8"]]
- 00c41548 ["CALL", null, ["callee:00c3ed68:8"]]
+ 00c44e84 ["INT_ADD", "register:40f0:8", ["const:c44e84:8", "const:4:8"]]
+ 00c44e84 ["CALL", null, ["callee:00c3ed68:8"]]
- 00c41548 bytes b9e7ff97
+ 00c44e84 bytes b9e7ff97
- 00c415a8 ["INT_ADD", "register:40f0:8", ["const:c415a8:8", "const:4:8"]]
- 00c415a8 ["CALL", null, ["callee:00c3ed68:8"]]
+ 00c44ee4 ["INT_ADD", "register:40f0:8", ["const:c44ee4:8", "const:4:8"]]
+ 00c44ee4 ["CALL", null, ["callee:00c3ed68:8"]]
- 00c415a8 bytes a1e7ff97
+ 00c44ee4 bytes a1e7ff97
- 00c41b4c ["INT_ADD", "register:40f0:8", ["const:c41b4c:8", "const:4:8"]]
- 00c41b4c ["CALL", null, ["callee:00c3ed68:8"]]
+ 00c45488 ["INT_ADD", "register:40f0:8", ["const:c45488:8", "const:4:8"]]
+ 00c45488 ["CALL", null, ["callee:00c3ed68:8"]]
- 00c41b4c bytes 38e6ff97
+ 00c45488 bytes 38e6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5ead2188f1bd310087c993b8e3a25c9"></a>

### [`00c42420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md) → [`00c45d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45d5c.md) FUN_00c45d5c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c45dcc",
      "incomplete_value": false,
      "site": "00c45dcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42490",
      "incomplete_value": false,
      "site": "00c42490",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:f80:8"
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
      "00c45dcc",
      "DATA",
      [
        "storage",
        "00c98f80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c45dcc",
      "DATA",
      [
        "storage",
        "00c9cca0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md#insn-00c42460) · [`00c42480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md#insn-00c42480) · [`00c42484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md#insn-00c42484)
- 新版 [`00c45d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45d5c.md#insn-00c45d9c) · [`00c45dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45d5c.md#insn-00c45dbc) · [`00c45dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45d5c.md#insn-00c45dc0)

~~~diff
- 00c42460 ["INT_ADD", "register:40f0:8", ["const:c42460:8", "const:4:8"]]
- 00c42460 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c45d9c ["INT_ADD", "register:40f0:8", ["const:c45d9c:8", "const:4:8"]]
+ 00c45d9c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c42460 bytes bc630094
+ 00c45d9c bytes b5630094
- 00c42480 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c45dbc ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c42480 bytes a80200d0
+ 00c45dbc bytes a80200f0
- 00c42484 ["COPY", "tmp:0:8", ["const:f80:8"]]
- 00c42484 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42484 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42484 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c45dc0 ["COPY", "tmp:0:8", ["const:ca0:8"]]
+ 00c45dc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45dc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45dc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42484 bytes 08013e91
+ 00c45dc0 bytes 08813291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdcb93a61626a2d874bbea55488acf5a"></a>

### [`00c424e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md) → [`00c45e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45e1c.md) FUN_00c45e1c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c45e8c",
      "incomplete_value": false,
      "site": "00c45e8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42550",
      "incomplete_value": false,
      "site": "00c42550",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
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
      "00c45e8c",
      "DATA",
      [
        "storage",
        "00c98ff0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c45e8c",
      "DATA",
      [
        "storage",
        "00c9cd10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md#insn-00c42520) · [`00c42540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md#insn-00c42540) · [`00c42544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md#insn-00c42544)
- 新版 [`00c45e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45e1c.md#insn-00c45e5c) · [`00c45e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45e1c.md#insn-00c45e7c) · [`00c45e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45e1c.md#insn-00c45e80)

~~~diff
- 00c42520 ["INT_ADD", "register:40f0:8", ["const:c42520:8", "const:4:8"]]
- 00c42520 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c45e5c ["INT_ADD", "register:40f0:8", ["const:c45e5c:8", "const:4:8"]]
+ 00c45e5c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c42520 bytes 8c630094
+ 00c45e5c bytes 85630094
- 00c42540 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c45e7c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c42540 bytes a80200d0
+ 00c45e7c bytes a80200f0
- 00c42544 ["COPY", "tmp:0:8", ["const:ff0:8"]]
- 00c42544 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42544 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42544 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c45e80 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 00c45e80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45e80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45e80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42544 bytes 08c13f91
+ 00c45e80 bytes 08413491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-618b9a496322b0d254626c4f6503ef32"></a>

### [`00c4259c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md) → [`00c45ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45ed8.md) FUN_00c45ed8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c45f4c",
      "incomplete_value": false,
      "site": "00c45f4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42610",
      "incomplete_value": false,
      "site": "00c42610",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "00c45f4c",
      "DATA",
      [
        "storage",
        "00c99060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c45f4c",
      "DATA",
      [
        "storage",
        "00c9cd80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c425e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md#insn-00c425e0) · [`00c42600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md#insn-00c42600) · [`00c42604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md#insn-00c42604)
- 新版 [`00c45f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45ed8.md#insn-00c45f1c) · [`00c45f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45ed8.md#insn-00c45f3c) · [`00c45f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45ed8.md#insn-00c45f40)

~~~diff
- 00c425e0 ["INT_ADD", "register:40f0:8", ["const:c425e0:8", "const:4:8"]]
- 00c425e0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c45f1c ["INT_ADD", "register:40f0:8", ["const:c45f1c:8", "const:4:8"]]
+ 00c45f1c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c425e0 bytes 5c630094
+ 00c45f1c bytes 55630094
- 00c42600 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c45f3c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c42600 bytes a80200f0
+ 00c45f3c bytes a80200f0
- 00c42604 ["COPY", "tmp:0:8", ["const:60:8"]]
- 00c42604 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42604 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42604 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c45f40 ["COPY", "tmp:0:8", ["const:d80:8"]]
+ 00c45f40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45f40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45f40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42604 bytes 08810191
+ 00c45f40 bytes 08013691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7d1f5713f0346d2df48570d25b80cfd"></a>

### [`00c42668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md) → [`00c45fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45fa4.md) FUN_00c45fa4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.61% / 新版 96.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c46024",
      "incomplete_value": false,
      "site": "00c46024",
      "value": [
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
    },
    "old": {
      "definition_site": "00c426e8",
      "incomplete_value": false,
      "site": "00c426e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:d0:8"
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
      "00c46024",
      "DATA",
      [
        "storage",
        "00c990d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c46024",
      "DATA",
      [
        "storage",
        "00c9cdf0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c426b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md#insn-00c426b8) · [`00c426d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md#insn-00c426d8) · [`00c426dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md#insn-00c426dc)
- 新版 [`00c45ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45fa4.md#insn-00c45ff4) · [`00c46014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45fa4.md#insn-00c46014) · [`00c46018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c45/00c45fa4.md#insn-00c46018)

~~~diff
- 00c426b8 ["INT_ADD", "register:40f0:8", ["const:c426b8:8", "const:4:8"]]
- 00c426b8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c45ff4 ["INT_ADD", "register:40f0:8", ["const:c45ff4:8", "const:4:8"]]
+ 00c45ff4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c426b8 bytes 26630094
+ 00c45ff4 bytes 1f630094
- 00c426d8 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c46014 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c426d8 bytes a80200f0
+ 00c46014 bytes a80200d0
- 00c426dc ["COPY", "tmp:0:8", ["const:d0:8"]]
- 00c426dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c426dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c426dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c46018 ["COPY", "tmp:0:8", ["const:df0:8"]]
+ 00c46018 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c46018 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c46018 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c426dc bytes 08410391
+ 00c46018 bytes 08c13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4407cd5abc513bdf5e6459ec790b402b"></a>

### [`00c42754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md) → [`00c46090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46090.md) FUN_00c46090

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c46100",
      "incomplete_value": false,
      "site": "00c46100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:ed0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c427c4",
      "incomplete_value": false,
      "site": "00c427c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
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
      "00c46100",
      "DATA",
      [
        "storage",
        "00c991b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c46100",
      "DATA",
      [
        "storage",
        "00c9ced0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md#insn-00c42794) · [`00c427b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md#insn-00c427b4) · [`00c427b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md#insn-00c427b8)
- 新版 [`00c460d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46090.md#insn-00c460d0) · [`00c460f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46090.md#insn-00c460f0) · [`00c460f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46090.md#insn-00c460f4)

~~~diff
- 00c42794 ["INT_ADD", "register:40f0:8", ["const:c42794:8", "const:4:8"]]
- 00c42794 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c460d0 ["INT_ADD", "register:40f0:8", ["const:c460d0:8", "const:4:8"]]
+ 00c460d0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c42794 bytes ef620094
+ 00c460d0 bytes e8620094
- 00c427b4 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c460f0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c427b4 bytes a80200f0
+ 00c460f0 bytes a80200d0
- 00c427b8 ["COPY", "tmp:0:8", ["const:1b0:8"]]
- 00c427b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c427b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c427b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c460f4 ["COPY", "tmp:0:8", ["const:ed0:8"]]
+ 00c460f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c460f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c460f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c427b8 bytes 08c10691
+ 00c460f4 bytes 08413b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e8a44affc7607aa8d3a7cd3fc697d80"></a>

### [`00c42814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md) → [`00c46150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46150.md) FUN_00c46150

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c461c0",
      "incomplete_value": false,
      "site": "00c461c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42884",
      "incomplete_value": false,
      "site": "00c42884",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:220:8"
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
      "00c461c0",
      "DATA",
      [
        "storage",
        "00c99220",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c461c0",
      "DATA",
      [
        "storage",
        "00c9cf40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md#insn-00c42854) · [`00c42874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md#insn-00c42874) · [`00c42878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md#insn-00c42878)
- 新版 [`00c46190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46150.md#insn-00c46190) · [`00c461b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46150.md#insn-00c461b0) · [`00c461b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46150.md#insn-00c461b4)

~~~diff
- 00c42854 ["INT_ADD", "register:40f0:8", ["const:c42854:8", "const:4:8"]]
- 00c42854 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c46190 ["INT_ADD", "register:40f0:8", ["const:c46190:8", "const:4:8"]]
+ 00c46190 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c42854 bytes bf620094
+ 00c46190 bytes b8620094
- 00c42874 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c461b0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c42874 bytes a80200f0
+ 00c461b0 bytes a80200d0
- 00c42878 ["COPY", "tmp:0:8", ["const:220:8"]]
- 00c42878 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42878 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42878 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c461b4 ["COPY", "tmp:0:8", ["const:f40:8"]]
+ 00c461b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c461b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c461b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42878 bytes 08810891
+ 00c461b4 bytes 08013d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c5effd302b5508696220e14534640b1"></a>

### [`00c428d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md) → [`00c46210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46210.md) FUN_00c46210

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c46284",
      "incomplete_value": false,
      "site": "00c46284",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42948",
      "incomplete_value": false,
      "site": "00c42948",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:290:8"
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
      "00c46284",
      "DATA",
      [
        "storage",
        "00c99290",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c46284",
      "DATA",
      [
        "storage",
        "00c9cfb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md#insn-00c42918) · [`00c42938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md#insn-00c42938) · [`00c4293c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md#insn-00c4293c)
- 新版 [`00c46254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46210.md#insn-00c46254) · [`00c46274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46210.md#insn-00c46274) · [`00c46278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46210.md#insn-00c46278)

~~~diff
- 00c42918 ["INT_ADD", "register:40f0:8", ["const:c42918:8", "const:4:8"]]
- 00c42918 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c46254 ["INT_ADD", "register:40f0:8", ["const:c46254:8", "const:4:8"]]
+ 00c46254 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c42918 bytes 8e620094
+ 00c46254 bytes 87620094
- 00c42938 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c46274 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c42938 bytes a80200f0
+ 00c46274 bytes a80200d0
- 00c4293c ["COPY", "tmp:0:8", ["const:290:8"]]
- 00c4293c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4293c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4293c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c46278 ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 00c46278 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c46278 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c46278 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4293c bytes 08410a91
+ 00c46278 bytes 08c13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac6610bebe15ea3c4963feb67ba4f124"></a>

### [`00c4299c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md) → [`00c462d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c462d8.md) FUN_00c462d8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c4634c",
      "incomplete_value": false,
      "site": "00c4634c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42a10",
      "incomplete_value": false,
      "site": "00c42a10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:300:8"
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
      "00c4634c",
      "DATA",
      [
        "storage",
        "00c99300",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4634c",
      "DATA",
      [
        "storage",
        "00c9d020",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c429e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md#insn-00c429e0) · [`00c42a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md#insn-00c42a00) · [`00c42a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md#insn-00c42a04)
- 新版 [`00c4631c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c462d8.md#insn-00c4631c) · [`00c4633c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c462d8.md#insn-00c4633c) · [`00c46340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c462d8.md#insn-00c46340)

~~~diff
- 00c429e0 ["INT_ADD", "register:40f0:8", ["const:c429e0:8", "const:4:8"]]
- 00c429e0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4631c ["INT_ADD", "register:40f0:8", ["const:c4631c:8", "const:4:8"]]
+ 00c4631c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c429e0 bytes 5c620094
+ 00c4631c bytes 55620094
- 00c42a00 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4633c ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c42a00 bytes a80200f0
+ 00c4633c bytes a80200f0
- 00c42a04 ["COPY", "tmp:0:8", ["const:300:8"]]
- 00c42a04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42a04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42a04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c46340 ["COPY", "tmp:0:8", ["const:20:8"]]
+ 00c46340 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c46340 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c46340 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42a04 bytes 08010c91
+ 00c46340 bytes 08810091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e3a61968fdd37d2c04a01cfcb40ad8c"></a>

### [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) → [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) FUN_00c463a0

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 12件 [`00c3b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c4754c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md) [`00c47640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md)
- 新版 呼出元 2件 [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 12件 [`00c3ed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ed68.md) [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c4ae88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ae88.md) [`00c4af7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4af7c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.72% / 新版 95.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c466e4",
      "incomplete_value": false,
      "site": "00c466e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42da8",
      "incomplete_value": false,
      "site": "00c42da8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:4c0:8"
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
      "definition_site": "00c46a00",
      "incomplete_value": false,
      "site": "00c46a00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c430c4",
      "incomplete_value": false,
      "site": "00c430c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c46c7c",
      "incomplete_value": false,
      "site": "00c46c7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43340",
      "incomplete_value": false,
      "site": "00c43340",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:530:8"
          ]
        ]
      ]
    },
    "ordinal": 53,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c46400",
      "DATA",
      [
        "storage",
        "00312b5c",
        "switchD_00c42acc::switchdataD_00312b5c",
        "ushort"
      ]
    ],
    [
      "00c46538",
      "PARAM",
      [
        "storage",
        "002ad1d3",
        null,
        "string"
      ]
    ],
    [
      "00c46550",
      "PARAM",
      [
        "storage",
        "002ac4ae",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c46400",
      "DATA",
      [
        "storage",
        "003140b4",
        "switchD_00c46408::switchdataD_003140b4",
        "ushort"
      ]
    ],
    [
      "00c46538",
      "PARAM",
      [
        "storage",
        "002ade74",
        null,
        "string"
      ]
    ],
    [
      "00c46550",
      "PARAM",
      [
        "storage",
        "002ad12e",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md#insn-00c42fb0) · [`00c42ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md#insn-00c42ab4) · [`00c42ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md#insn-00c42ab8)
- 新版 [`00c468ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md#insn-00c468ec) · [`00c463f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md#insn-00c463f0) · [`00c463f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md#insn-00c463f4)

~~~diff
- 00c42fb0 ["INT_ADD", "register:40f0:8", ["const:c42fb0:8", "const:4:8"]]
- 00c42fb0 ["CALL", null, ["callee:00c3ed68:8"]]
+ 00c468ec ["INT_ADD", "register:40f0:8", ["const:c468ec:8", "const:4:8"]]
+ 00c468ec ["CALL", null, ["callee:00c3ed68:8"]]
- 00c42fb0 bytes 1fe1ff97
+ 00c468ec bytes 1fe1ff97
- 00c42ab4 ["COPY", "register:4070:8", ["const:312000:8"]]
+ 00c463f0 ["COPY", "register:4070:8", ["const:314000:8"]]
- 00c42ab4 bytes 8eb6ff90
+ 00c463f0 bytes 6eb6ffd0
- 00c42ab8 ["COPY", "tmp:0:8", ["const:b5c:8"]]
- 00c42ab8 ["INT_CARRY", "register:105:1", ["register:4070:8", "tmp:0:8"]]
- 00c42ab8 ["INT_SCARRY", "register:106:1", ["register:4070:8", "tmp:0:8"]]
- 00c42ab8 ["INT_ADD", "tmp:1:8", ["register:4070:8", "tmp:0:8"]]
+ 00c463f4 ["COPY", "tmp:0:8", ["const:b4:8"]]
+ 00c463f4 ["INT_CARRY", "register:105:1", ["register:4070:8", "tmp:0:8"]]
+ 00c463f4 ["INT_SCARRY", "register:106:1", ["register:4070:8", "tmp:0:8"]]
+ 00c463f4 ["INT_ADD", "tmp:1:8", ["register:4070:8", "tmp:0:8"]]
- 00c42ab8 bytes ce712d91
+ 00c463f4 bytes ced10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 最優先の変更候補 (13)

[一覧の目次](README.md)

<a id="compare-cd67fac786ac334627bdd5e1d89d3845"></a>

### [`00530e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530e44.md) → [`00533074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533074.md) FUN_00533074

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005330c4",
      "incomplete_value": true,
      "site": "005330c8",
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
      "definition_site": "00530e94",
      "incomplete_value": true,
      "site": "00530e98",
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
    "kind": "call_target",
    "new": {
      "definition_site": "005330ac",
      "incomplete_value": true,
      "site": "005330ac",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530e7c",
      "incomplete_value": true,
      "site": "00530e7c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005330e8",
      "incomplete_value": true,
      "site": "005330e8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530eb8",
      "incomplete_value": true,
      "site": "00530eb8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "0053309c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005330bc",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "005330c8",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "0053309c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005330bc",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "005330c8",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530e44.md#insn-00530e7c) · [`00530eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530e44.md#insn-00530eb8) · [`00530e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530e44.md#insn-00530e5c)
- 新版 [`005330ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533074.md#insn-005330ac) · [`005330e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533074.md#insn-005330e8) · [`0053308c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533074.md#insn-0053308c)

~~~diff
- 00530e7c ["COPY", "register:0:8", ["register:4048:8"]]
- 00530e7c ["INT_ADD", "register:40f0:8", ["const:530e7c:8", "const:4:8"]]
- 00530e7c ["CALLIND", null, ["register:0:8"]]
+ 005330ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 005330ac ["INT_ADD", "register:40f0:8", ["const:5330ac:8", "const:4:8"]]
+ 005330ac ["CALLIND", null, ["register:0:8"]]
- 00530e7c bytes 20013fd6
+ 005330ac bytes 20013fd6
- 00530eb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530eb8 ["INT_ADD", "register:40f0:8", ["const:530eb8:8", "const:4:8"]]
- 00530eb8 ["CALLIND", null, ["register:0:8"]]
+ 005330e8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005330e8 ["INT_ADD", "register:40f0:8", ["const:5330e8:8", "const:4:8"]]
+ 005330e8 ["CALLIND", null, ["register:0:8"]]
- 00530eb8 bytes 20013fd6
+ 005330e8 bytes 20013fd6
- 00530e5c ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 0053308c ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00530e5c bytes d5390090
+ 0053308c bytes d53900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2416e8beabefa9ab04b248411ee9dd41"></a>

### [`00530ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ee8.md) → [`00533118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533118.md) FUN_00533118

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.19% / 新版 89.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533168",
      "incomplete_value": true,
      "site": "0053316c",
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
      "definition_site": "00530f38",
      "incomplete_value": true,
      "site": "00530f3c",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00533150",
      "incomplete_value": true,
      "site": "00533150",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530f20",
      "incomplete_value": true,
      "site": "00530f20",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0053318c",
      "incomplete_value": true,
      "site": "0053318c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530f5c",
      "incomplete_value": true,
      "site": "00530f5c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00533140",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00533160",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "0053316c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00533140",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00533160",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "0053316c",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ee8.md#insn-00530f20) · [`00530f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ee8.md#insn-00530f5c) · [`00530f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ee8.md#insn-00530f00)
- 新版 [`00533150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533118.md#insn-00533150) · [`0053318c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533118.md#insn-0053318c) · [`00533130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533118.md#insn-00533130)

~~~diff
- 00530f20 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530f20 ["INT_ADD", "register:40f0:8", ["const:530f20:8", "const:4:8"]]
- 00530f20 ["CALLIND", null, ["register:0:8"]]
+ 00533150 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533150 ["INT_ADD", "register:40f0:8", ["const:533150:8", "const:4:8"]]
+ 00533150 ["CALLIND", null, ["register:0:8"]]
- 00530f20 bytes 20013fd6
+ 00533150 bytes 20013fd6
- 00530f5c ["COPY", "register:0:8", ["register:4048:8"]]
- 00530f5c ["INT_ADD", "register:40f0:8", ["const:530f5c:8", "const:4:8"]]
- 00530f5c ["CALLIND", null, ["register:0:8"]]
+ 0053318c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0053318c ["INT_ADD", "register:40f0:8", ["const:53318c:8", "const:4:8"]]
+ 0053318c ["CALLIND", null, ["register:0:8"]]
- 00530f5c bytes 20013fd6
+ 0053318c bytes 20013fd6
- 00530f00 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 00533130 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00530f00 bytes d5390090
+ 00533130 bytes d53900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fd4dee9fc3cdcebbdadf003fab883bf"></a>

### [`00530fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530fec.md) → [`0053321c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053321c.md) FUN_0053321c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053326c",
      "incomplete_value": true,
      "site": "00533270",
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
      "definition_site": "0053103c",
      "incomplete_value": true,
      "site": "00531040",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00533254",
      "incomplete_value": true,
      "site": "00533254",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531024",
      "incomplete_value": true,
      "site": "00531024",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00533290",
      "incomplete_value": true,
      "site": "00533290",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531060",
      "incomplete_value": true,
      "site": "00531060",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00533244",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00533264",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "00533270",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00533244",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00533264",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "00533270",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530fec.md#insn-00531024) · [`00531060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530fec.md#insn-00531060) · [`00531004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530fec.md#insn-00531004)
- 新版 [`00533254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053321c.md#insn-00533254) · [`00533290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053321c.md#insn-00533290) · [`00533234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053321c.md#insn-00533234)

~~~diff
- 00531024 ["COPY", "register:0:8", ["register:4048:8"]]
- 00531024 ["INT_ADD", "register:40f0:8", ["const:531024:8", "const:4:8"]]
- 00531024 ["CALLIND", null, ["register:0:8"]]
+ 00533254 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533254 ["INT_ADD", "register:40f0:8", ["const:533254:8", "const:4:8"]]
+ 00533254 ["CALLIND", null, ["register:0:8"]]
- 00531024 bytes 20013fd6
+ 00533254 bytes 20013fd6
- 00531060 ["COPY", "register:0:8", ["register:4048:8"]]
- 00531060 ["INT_ADD", "register:40f0:8", ["const:531060:8", "const:4:8"]]
- 00531060 ["CALLIND", null, ["register:0:8"]]
+ 00533290 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533290 ["INT_ADD", "register:40f0:8", ["const:533290:8", "const:4:8"]]
+ 00533290 ["CALLIND", null, ["register:0:8"]]
- 00531060 bytes 20013fd6
+ 00533290 bytes 20013fd6
- 00531004 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 00533234 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00531004 bytes b53900f0
+ 00533234 bytes d53900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9c00f93a7691f9d4942f3a3c51e08bf"></a>

### [`00531090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531090.md) → [`005332c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005332c0.md) FUN_005332c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.19% / 新版 89.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533310",
      "incomplete_value": true,
      "site": "00533314",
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
      "definition_site": "005310e0",
      "incomplete_value": true,
      "site": "005310e4",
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
    "kind": "call_target",
    "new": {
      "definition_site": "005332f8",
      "incomplete_value": true,
      "site": "005332f8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005310c8",
      "incomplete_value": true,
      "site": "005310c8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00533334",
      "incomplete_value": true,
      "site": "00533334",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531104",
      "incomplete_value": true,
      "site": "00531104",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "005332e8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00533308",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "00533314",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "005332e8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00533308",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "00533314",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005310c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531090.md#insn-005310c8) · [`00531104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531090.md#insn-00531104) · [`005310a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531090.md#insn-005310a8)
- 新版 [`005332f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005332c0.md#insn-005332f8) · [`00533334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005332c0.md#insn-00533334) · [`005332d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005332c0.md#insn-005332d8)

~~~diff
- 005310c8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005310c8 ["INT_ADD", "register:40f0:8", ["const:5310c8:8", "const:4:8"]]
- 005310c8 ["CALLIND", null, ["register:0:8"]]
+ 005332f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005332f8 ["INT_ADD", "register:40f0:8", ["const:5332f8:8", "const:4:8"]]
+ 005332f8 ["CALLIND", null, ["register:0:8"]]
- 005310c8 bytes 20013fd6
+ 005332f8 bytes 20013fd6
- 00531104 ["COPY", "register:0:8", ["register:4048:8"]]
- 00531104 ["INT_ADD", "register:40f0:8", ["const:531104:8", "const:4:8"]]
- 00531104 ["CALLIND", null, ["register:0:8"]]
+ 00533334 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533334 ["INT_ADD", "register:40f0:8", ["const:533334:8", "const:4:8"]]
+ 00533334 ["CALLIND", null, ["register:0:8"]]
- 00531104 bytes 20013fd6
+ 00533334 bytes 20013fd6
- 005310a8 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 005332d8 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 005310a8 bytes b53900f0
+ 005332d8 bytes d53900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2812da9e6595d3febde934090968be1"></a>

### [`0053121c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053121c.md) → [`0053344c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053344c.md) FUN_0053344c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533484",
      "incomplete_value": true,
      "site": "00533484",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:87:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531254",
      "incomplete_value": true,
      "site": "00531254",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2a7:8"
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
      "00533474",
      "READ",
      [
        "storage",
        "002b72a7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00533474",
      "READ",
      [
        "storage",
        "002b8087",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053121c.md#insn-00531234) · [`00531238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053121c.md#insn-00531238) · [`00531260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053121c.md#insn-00531260)
- 新版 [`00533464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053344c.md#insn-00533464) · [`00533468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053344c.md#insn-00533468) · [`00533490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053344c.md#insn-00533490)

~~~diff
- 00531234 ["COPY", "register:4048:8", ["const:2b7000:8"]]
+ 00533464 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 00531234 bytes 29ecffd0
+ 00533464 bytes 29ecffb0
- 00531238 ["COPY", "tmp:0:8", ["const:2a7:8"]]
- 00531238 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00531238 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00531238 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00533468 ["COPY", "tmp:0:8", ["const:87:8"]]
+ 00533468 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00533468 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00533468 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00531238 bytes 299d0a91
+ 00533468 bytes 291d0291
- 00531260 ["INT_ADD", "register:40f0:8", ["const:531260:8", "const:4:8"]]
- 00531260 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00533490 ["INT_ADD", "register:40f0:8", ["const:533490:8", "const:4:8"]]
+ 00533490 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00531260 bytes d8a11c94
+ 00533490 bytes 94a71c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9998f21410c001efcf9031d97248e09d"></a>

### [`00531314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531314.md) → [`00533544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533544.md) FUN_00533544

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533570",
      "incomplete_value": true,
      "site": "00533574",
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
      "definition_site": "00531340",
      "incomplete_value": true,
      "site": "00531344",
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
      "00533564",
      "READ",
      [
        "storage",
        "00c9c4b8",
        null,
        "pointer"
      ]
    ],
    [
      "00533574",
      "DATA",
      [
        "storage",
        "00c68c80",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00533564",
      "READ",
      [
        "storage",
        "00ca01d8",
        null,
        "pointer"
      ]
    ],
    [
      "00533574",
      "DATA",
      [
        "storage",
        "00c6c5a0",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531314.md#insn-00531328) · [`0053132c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531314.md#insn-0053132c) · [`00531334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531314.md#insn-00531334)
- 新版 [`00533558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533544.md#insn-00533558) · [`0053355c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533544.md#insn-0053355c) · [`00533564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533544.md#insn-00533564)

~~~diff
- 00531328 ["INT_ADD", "register:40f0:8", ["const:531328:8", "const:4:8"]]
- 00531328 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00533558 ["INT_ADD", "register:40f0:8", ["const:533558:8", "const:4:8"]]
+ 00533558 ["CALL", null, ["callee:00c5cae0:8"]]
- 00531328 bytes a69f1c94
+ 00533558 bytes 62a51c94
- 0053132c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0053355c ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 0053132c bytes 493b00f0
+ 0053355c bytes 693b00b0
- 00531334 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:4b8:8"]]
- 00531334 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00533564 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1d8:8"]]
+ 00533564 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00531334 bytes 295d42f9
+ 00533564 bytes 29ed40f9
~~~


<a id="compare-a08fdadc62d6adaa20d67523d54b8fd4"></a>

### [`0053135c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053135c.md) → [`0053358c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053358c.md) FUN_0053358c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005335c4",
      "incomplete_value": true,
      "site": "005335c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:47a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531394",
      "incomplete_value": true,
      "site": "00531394",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7c3:8"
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
      "005335b4",
      "READ",
      [
        "storage",
        "002ae7c3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005335b4",
      "READ",
      [
        "storage",
        "002af47a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053135c.md#insn-00531374) · [`00531378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053135c.md#insn-00531378) · [`005313a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053135c.md#insn-005313a0)
- 新版 [`005335a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053358c.md#insn-005335a4) · [`005335a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053358c.md#insn-005335a8) · [`005335d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053358c.md#insn-005335d0)

~~~diff
- 00531374 ["COPY", "register:4048:8", ["const:2ae000:8"]]
+ 005335a4 ["COPY", "register:4048:8", ["const:2af000:8"]]
- 00531374 bytes e9ebffb0
+ 005335a4 bytes e9ebff90
- 00531378 ["COPY", "tmp:0:8", ["const:7c3:8"]]
- 00531378 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00531378 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00531378 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005335a8 ["COPY", "tmp:0:8", ["const:47a:8"]]
+ 005335a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005335a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005335a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00531378 bytes 290d1f91
+ 005335a8 bytes 29e91191
- 005313a0 ["INT_ADD", "register:40f0:8", ["const:5313a0:8", "const:4:8"]]
- 005313a0 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 005335d0 ["INT_ADD", "register:40f0:8", ["const:5335d0:8", "const:4:8"]]
+ 005335d0 ["CALL", null, ["callee:00c5d2e0:8"]]
- 005313a0 bytes 88a11c94
+ 005335d0 bytes 44a71c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbebafd022c41acaad9879f27be1825d"></a>

### [`00531404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531404.md) → [`00533634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533634.md) FUN_00533634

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
      "definition_site": "00533650",
      "incomplete_value": true,
      "site": "00533650",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:82a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531420",
      "incomplete_value": true,
      "site": "00531420",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bcb:8"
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
      "definition_site": "00533648",
      "incomplete_value": true,
      "site": "00533654",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00531418",
      "incomplete_value": true,
      "site": "00531424",
      "value": [
        "LOAD",
        "8",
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
      "00533640",
      "READ",
      [
        "storage",
        "002a9bcb",
        null,
        "string"
      ]
    ],
    [
      "00533648",
      "READ",
      [
        "storage",
        "002a9bd2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00533640",
      "READ",
      [
        "storage",
        "002aa82a",
        null,
        "string"
      ]
    ],
    [
      "00533648",
      "READ",
      [
        "storage",
        "002aa831",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531404.md#insn-00531408) · [`0053140c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531404.md#insn-0053140c)
- 新版 [`00533638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533634.md#insn-00533638) · [`0053363c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533634.md#insn-0053363c)

~~~diff
- 00531408 ["COPY", "register:4050:8", ["const:2a9000:8"]]
+ 00533638 ["COPY", "register:4050:8", ["const:2aa000:8"]]
- 00531408 bytes caebff90
+ 00533638 bytes aaebfff0
- 0053140c ["COPY", "tmp:0:8", ["const:bcb:8"]]
- 0053140c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0053140c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0053140c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0053363c ["COPY", "tmp:0:8", ["const:82a:8"]]
+ 0053363c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0053363c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0053363c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0053140c bytes 4a2d2f91
+ 0053363c bytes 4aa92091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4420c9e3da138d6e57a567b4da116a07"></a>

### [`0053147c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053147c.md) → [`005336ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005336ac.md) FUN_005336ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005336e4",
      "incomplete_value": true,
      "site": "005336e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:aba:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005314b4",
      "incomplete_value": true,
      "site": "005314b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cfb:8"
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
      "005336d4",
      "READ",
      [
        "storage",
        "002b4cfb",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005336d4",
      "READ",
      [
        "storage",
        "002b5aba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053147c.md#insn-00531494) · [`00531498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053147c.md#insn-00531498) · [`005314c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053147c.md#insn-005314c0)
- 新版 [`005336c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005336ac.md#insn-005336c4) · [`005336c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005336ac.md#insn-005336c8) · [`005336f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005336ac.md#insn-005336f0)

~~~diff
- 00531494 ["COPY", "register:4048:8", ["const:2b4000:8"]]
+ 005336c4 ["COPY", "register:4048:8", ["const:2b5000:8"]]
- 00531494 bytes 09ecfff0
+ 005336c4 bytes 09ecffd0
- 00531498 ["COPY", "tmp:0:8", ["const:cfb:8"]]
- 00531498 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00531498 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00531498 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005336c8 ["COPY", "tmp:0:8", ["const:aba:8"]]
+ 005336c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005336c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005336c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00531498 bytes 29ed3391
+ 005336c8 bytes 29e92a91
- 005314c0 ["INT_ADD", "register:40f0:8", ["const:5314c0:8", "const:4:8"]]
- 005314c0 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 005336f0 ["INT_ADD", "register:40f0:8", ["const:5336f0:8", "const:4:8"]]
+ 005336f0 ["CALL", null, ["callee:00c5d2e0:8"]]
- 005314c0 bytes 40a11c94
+ 005336f0 bytes fca61c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15b33737cf89060d2a243612968b63c3"></a>

### [`00531574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531574.md) → [`005337a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005337a4.md) FUN_005337a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005337d8",
      "incomplete_value": true,
      "site": "005337e4",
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
      "definition_site": "005315a8",
      "incomplete_value": true,
      "site": "005315b4",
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
      "005337c8",
      "READ",
      [
        "storage",
        "00c9c4e0",
        null,
        "pointer"
      ]
    ],
    [
      "005337e4",
      "DATA",
      [
        "storage",
        "00c68d58",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "005337c8",
      "READ",
      [
        "storage",
        "00ca0200",
        null,
        "pointer"
      ]
    ],
    [
      "005337e4",
      "DATA",
      [
        "storage",
        "00c6c678",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053158c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531574.md#insn-0053158c) · [`00531590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531574.md#insn-00531590) · [`00531598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531574.md#insn-00531598)
- 新版 [`005337bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005337a4.md#insn-005337bc) · [`005337c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005337a4.md#insn-005337c0) · [`005337c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005337a4.md#insn-005337c8)

~~~diff
- 0053158c ["INT_ADD", "register:40f0:8", ["const:53158c:8", "const:4:8"]]
- 0053158c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005337bc ["INT_ADD", "register:40f0:8", ["const:5337bc:8", "const:4:8"]]
+ 005337bc ["CALL", null, ["callee:00c5cae0:8"]]
- 0053158c bytes 0d9f1c94
+ 005337bc bytes c9a41c94
- 00531590 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005337c0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00531590 bytes 483b00f0
+ 005337c0 bytes 683b00b0
- 00531598 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e0:8"]]
- 00531598 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005337c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:200:8"]]
+ 005337c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00531598 bytes 087142f9
+ 005337c8 bytes 080141f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4d8b34454dc99c5019986eb1fdd5eee"></a>

### [`00531684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531684.md) → [`005338b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005338b4.md) FUN_005338b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005338ec",
      "incomplete_value": true,
      "site": "005338ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dc1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005316bc",
      "incomplete_value": true,
      "site": "005316bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f6:8"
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
      "005338dc",
      "READ",
      [
        "storage",
        "002a40f6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005338dc",
      "READ",
      [
        "storage",
        "002a4dc1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005316a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531684.md#insn-005316a0) · [`005316c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531684.md#insn-005316c8) · [`005316d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531684.md#insn-005316d8)
- 新版 [`005338d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005338b4.md#insn-005338d0) · [`005338f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005338b4.md#insn-005338f8) · [`00533908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005338b4.md#insn-00533908)

~~~diff
- 005316a0 ["COPY", "tmp:0:8", ["const:f6:8"]]
- 005316a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005316a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005316a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005338d0 ["COPY", "tmp:0:8", ["const:dc1:8"]]
+ 005338d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005338d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005338d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005316a0 bytes 29d90391
+ 005338d0 bytes 29053791
- 005316c8 ["INT_ADD", "register:40f0:8", ["const:5316c8:8", "const:4:8"]]
- 005316c8 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 005338f8 ["INT_ADD", "register:40f0:8", ["const:5338f8:8", "const:4:8"]]
+ 005338f8 ["CALL", null, ["callee:00c5d2e0:8"]]
- 005316c8 bytes bea01c94
+ 005338f8 bytes 7aa61c94
- 005316d8 ["INT_ADD", "register:40f0:8", ["const:5316d8:8", "const:4:8"]]
- 005316d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00533908 ["INT_ADD", "register:40f0:8", ["const:533908:8", "const:4:8"]]
+ 00533908 ["CALL", null, ["callee:00c5cb00:8"]]
- 005316d8 bytes c29e1c94
+ 00533908 bytes 7ea41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd6b9096a02ae75611ff077738c2710e"></a>

### [`0053177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053177c.md) → [`005339ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005339ac.md) FUN_005339ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005339e0",
      "incomplete_value": true,
      "site": "005339ec",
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
      "definition_site": "005317b0",
      "incomplete_value": true,
      "site": "005317bc",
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
      "005339d0",
      "READ",
      [
        "storage",
        "00c9c4c0",
        null,
        "pointer"
      ]
    ],
    [
      "005339ec",
      "DATA",
      [
        "storage",
        "00c69cf0",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "005339d0",
      "READ",
      [
        "storage",
        "00ca01e0",
        null,
        "pointer"
      ]
    ],
    [
      "005339ec",
      "DATA",
      [
        "storage",
        "00c6d610",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053177c.md#insn-00531794) · [`00531798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053177c.md#insn-00531798) · [`005317a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053177c.md#insn-005317a0)
- 新版 [`005339c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005339ac.md#insn-005339c4) · [`005339c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005339ac.md#insn-005339c8) · [`005339d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005339ac.md#insn-005339d0)

~~~diff
- 00531794 ["INT_ADD", "register:40f0:8", ["const:531794:8", "const:4:8"]]
- 00531794 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005339c4 ["INT_ADD", "register:40f0:8", ["const:5339c4:8", "const:4:8"]]
+ 005339c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00531794 bytes 8b9e1c94
+ 005339c4 bytes 47a41c94
- 00531798 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005339c8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00531798 bytes 483b00f0
+ 005339c8 bytes 683b00b0
- 005317a0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4c0:8"]]
- 005317a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005339d0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1e0:8"]]
+ 005339d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005317a0 bytes 086142f9
+ 005339d0 bytes 08f140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf8bdd4f2fdb1b796050e3e1ed23fac5"></a>

### [`005318c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005318c4.md) → [`00533af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533af4.md) FUN_00533af4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533b2c",
      "incomplete_value": true,
      "site": "00533b2c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005318fc",
      "incomplete_value": true,
      "site": "005318fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:307:8"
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
      "00533b1c",
      "READ",
      [
        "storage",
        "002bb307",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00533b1c",
      "READ",
      [
        "storage",
        "002bc01a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005318dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005318c4.md#insn-005318dc) · [`005318e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005318c4.md#insn-005318e0) · [`00531908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005318c4.md#insn-00531908)
- 新版 [`00533b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533af4.md#insn-00533b0c) · [`00533b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533af4.md#insn-00533b10) · [`00533b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533af4.md#insn-00533b38)

~~~diff
- 005318dc ["COPY", "register:4048:8", ["const:2bb000:8"]]
+ 00533b0c ["COPY", "register:4048:8", ["const:2bc000:8"]]
- 005318dc bytes 49ecffd0
+ 00533b0c bytes 49ecffb0
- 005318e0 ["COPY", "tmp:0:8", ["const:307:8"]]
- 005318e0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005318e0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005318e0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00533b10 ["COPY", "tmp:0:8", ["const:1a:8"]]
+ 00533b10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00533b10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00533b10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005318e0 bytes 291d0c91
+ 00533b10 bytes 29690091
- 00531908 ["INT_ADD", "register:40f0:8", ["const:531908:8", "const:4:8"]]
- 00531908 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00533b38 ["INT_ADD", "register:40f0:8", ["const:533b38:8", "const:4:8"]]
+ 00533b38 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00531908 bytes 2ea01c94
+ 00533b38 bytes eaa51c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64207b47689731d8a0364e64b4e6d2d2"></a>

### [`005319bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005319bc.md) → [`00533bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533bec.md) FUN_00533bec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053ccb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053eee0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533c14",
      "incomplete_value": true,
      "site": "00533c14",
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
      "definition_site": "005319e4",
      "incomplete_value": true,
      "site": "005319e4",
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
      "00533c0c",
      "READ",
      [
        "storage",
        "00c9c4c8",
        null,
        "pointer"
      ]
    ],
    [
      "00533c14",
      "DATA",
      [
        "storage",
        "00c69d80",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00533c0c",
      "READ",
      [
        "storage",
        "00ca01e8",
        null,
        "pointer"
      ]
    ],
    [
      "00533c14",
      "DATA",
      [
        "storage",
        "00c6d6a0",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005319d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005319bc.md#insn-005319d0) · [`005319d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005319bc.md#insn-005319d4) · [`005319dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005319bc.md#insn-005319dc)
- 新版 [`00533c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533bec.md#insn-00533c00) · [`00533c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533bec.md#insn-00533c04) · [`00533c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533bec.md#insn-00533c0c)

~~~diff
- 005319d0 ["INT_ADD", "register:40f0:8", ["const:5319d0:8", "const:4:8"]]
- 005319d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00533c00 ["INT_ADD", "register:40f0:8", ["const:533c00:8", "const:4:8"]]
+ 00533c00 ["CALL", null, ["callee:00c5cae0:8"]]
- 005319d0 bytes fc9d1c94
+ 00533c00 bytes b8a31c94
- 005319d4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00533c04 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005319d4 bytes 483b00f0
+ 00533c04 bytes 683b00b0
- 005319dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4c8:8"]]
- 005319dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00533c0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1e8:8"]]
+ 00533c0c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005319dc bytes 086542f9
+ 00533c0c bytes 08f540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d165b3a3691a7cf4fc8fa6d0591f3d1"></a>

### [`00531b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531b8c.md) → [`00533dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533dbc.md) FUN_00533dbc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053ccb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053eee0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533de4",
      "incomplete_value": true,
      "site": "00533de4",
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
      "definition_site": "00531bb4",
      "incomplete_value": true,
      "site": "00531bb4",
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
      "00533ddc",
      "READ",
      [
        "storage",
        "00c9c4e8",
        null,
        "pointer"
      ]
    ],
    [
      "00533de4",
      "DATA",
      [
        "storage",
        "00c69df8",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00533ddc",
      "READ",
      [
        "storage",
        "00ca0208",
        null,
        "pointer"
      ]
    ],
    [
      "00533de4",
      "DATA",
      [
        "storage",
        "00c6d718",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531b8c.md#insn-00531ba0) · [`00531ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531b8c.md#insn-00531ba4) · [`00531bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531b8c.md#insn-00531bac)
- 新版 [`00533dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533dbc.md#insn-00533dd0) · [`00533dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533dbc.md#insn-00533dd4) · [`00533ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533dbc.md#insn-00533ddc)

~~~diff
- 00531ba0 ["INT_ADD", "register:40f0:8", ["const:531ba0:8", "const:4:8"]]
- 00531ba0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00533dd0 ["INT_ADD", "register:40f0:8", ["const:533dd0:8", "const:4:8"]]
+ 00533dd0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00531ba0 bytes 889d1c94
+ 00533dd0 bytes 44a31c94
- 00531ba4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00533dd4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00531ba4 bytes 483b00f0
+ 00533dd4 bytes 683b00b0
- 00531bac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e8:8"]]
- 00531bac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00533ddc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:208:8"]]
+ 00533ddc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00531bac bytes 087542f9
+ 00533ddc bytes 080541f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a6da913bd930ba66233a82820752a05"></a>

### [`00531c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c64.md) → [`00533e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e94.md) FUN_00533e94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533ecc",
      "incomplete_value": true,
      "site": "00533ecc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531c9c",
      "incomplete_value": true,
      "site": "00531c9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3fd:8"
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
      "00533ebc",
      "READ",
      [
        "storage",
        "002ab3fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00533ebc",
      "READ",
      [
        "storage",
        "002ac07d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c64.md#insn-00531c7c) · [`00531c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c64.md#insn-00531c80) · [`00531ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c64.md#insn-00531ca8)
- 新版 [`00533eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e94.md#insn-00533eac) · [`00533eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e94.md#insn-00533eb0) · [`00533ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e94.md#insn-00533ed8)

~~~diff
- 00531c7c ["COPY", "register:4048:8", ["const:2ab000:8"]]
+ 00533eac ["COPY", "register:4048:8", ["const:2ac000:8"]]
- 00531c7c bytes c9ebffd0
+ 00533eac bytes c9ebffb0
- 00531c80 ["COPY", "tmp:0:8", ["const:3fd:8"]]
- 00531c80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00531c80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00531c80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00533eb0 ["COPY", "tmp:0:8", ["const:7d:8"]]
+ 00533eb0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00533eb0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00533eb0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00531c80 bytes 29f50f91
+ 00533eb0 bytes 29f50191
- 00531ca8 ["INT_ADD", "register:40f0:8", ["const:531ca8:8", "const:4:8"]]
- 00531ca8 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00533ed8 ["INT_ADD", "register:40f0:8", ["const:533ed8:8", "const:4:8"]]
+ 00533ed8 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00531ca8 bytes 469f1c94
+ 00533ed8 bytes 02a51c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3fac7332baa29f270f17eea44e26807"></a>

### [`00531d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531d5c.md) → [`00533f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533f8c.md) FUN_00533f8c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md) [`0053f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f374.md) [`00540a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540a44.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md) [`005415a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415a4.md) [`00542c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542c74.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00533fd8",
      "incomplete_value": true,
      "site": "00533fe4",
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
      "definition_site": "00531da8",
      "incomplete_value": true,
      "site": "00531db4",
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
      "00533fcc",
      "READ",
      [
        "storage",
        "00c9c4b0",
        null,
        "pointer"
      ]
    ],
    [
      "00533fe4",
      "DATA",
      [
        "storage",
        "00c68c20",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00533fcc",
      "READ",
      [
        "storage",
        "00ca01d0",
        null,
        "pointer"
      ]
    ],
    [
      "00533fe4",
      "DATA",
      [
        "storage",
        "00c6c540",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531d5c.md#insn-00531d8c) · [`00531d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531d5c.md#insn-00531d90) · [`00531d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531d5c.md#insn-00531d9c)
- 新版 [`00533fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533f8c.md#insn-00533fbc) · [`00533fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533f8c.md#insn-00533fc0) · [`00533fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533f8c.md#insn-00533fcc)

~~~diff
- 00531d8c ["INT_ADD", "register:40f0:8", ["const:531d8c:8", "const:4:8"]]
- 00531d8c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00533fbc ["INT_ADD", "register:40f0:8", ["const:533fbc:8", "const:4:8"]]
+ 00533fbc ["CALL", null, ["callee:00c5cae0:8"]]
- 00531d8c bytes 0d9d1c94
+ 00533fbc bytes c9a21c94
- 00531d90 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00533fc0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00531d90 bytes 483b00f0
+ 00533fc0 bytes 683b00b0
- 00531d9c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4b0:8"]]
- 00531d9c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00533fcc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1d0:8"]]
+ 00533fcc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00531d9c bytes 085942f9
+ 00533fcc bytes 08e940f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11a0785a725282e4803056920f8a2ecb"></a>

### [`00531f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md) → [`005341a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005341a4.md) FUN_005341a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005341dc",
      "incomplete_value": true,
      "site": "005341dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00531fac",
      "incomplete_value": true,
      "site": "00531fac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:29e000:8"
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
      "005341cc",
      "READ",
      [
        "storage",
        "0029ef60",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005341cc",
      "READ",
      [
        "storage",
        "0029fbe0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00531f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md#insn-00531f8c) · [`00531f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md#insn-00531f90) · [`00531fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md#insn-00531fb8)
- 新版 [`005341bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005341a4.md#insn-005341bc) · [`005341c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005341a4.md#insn-005341c0) · [`005341e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005341a4.md#insn-005341e8)

~~~diff
- 00531f8c ["COPY", "register:4048:8", ["const:29e000:8"]]
+ 005341bc ["COPY", "register:4048:8", ["const:29f000:8"]]
- 00531f8c bytes 69ebffb0
+ 005341bc bytes 49ebfff0
- 00531f90 ["COPY", "tmp:0:8", ["const:f60:8"]]
- 00531f90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00531f90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00531f90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005341c0 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 005341c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005341c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005341c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00531f90 bytes 29813d91
+ 005341c0 bytes 29812f91
- 00531fb8 ["INT_ADD", "register:40f0:8", ["const:531fb8:8", "const:4:8"]]
- 00531fb8 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 005341e8 ["INT_ADD", "register:40f0:8", ["const:5341e8:8", "const:4:8"]]
+ 005341e8 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00531fb8 bytes 829e1c94
+ 005341e8 bytes 3ea41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca9dc74c93bcb1ba2a6a13acc4845d84"></a>

### [`0053201c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053201c.md) → [`0053424c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053424c.md) FUN_0053424c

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
      "definition_site": "00534258",
      "incomplete_value": true,
      "site": "00534268",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:11d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00532028",
      "incomplete_value": true,
      "site": "00532038",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:473:8"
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
      "definition_site": "0053426c",
      "incomplete_value": true,
      "site": "0053426c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0053203c",
      "incomplete_value": true,
      "site": "0053203c",
      "value": [
        "LOAD",
        "8",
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
      "00534258",
      "READ",
      [
        "storage",
        "002a5473",
        null,
        "string"
      ]
    ],
    [
      "00534260",
      "READ",
      [
        "storage",
        "002a5481",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00534258",
      "READ",
      [
        "storage",
        "002a611d",
        null,
        "string"
      ]
    ],
    [
      "00534260",
      "READ",
      [
        "storage",
        "002a612b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00532020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053201c.md#insn-00532020) · [`00532024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053201c.md#insn-00532024)
- 新版 [`00534250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053424c.md#insn-00534250) · [`00534254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053424c.md#insn-00534254)

~~~diff
- 00532020 ["COPY", "register:4050:8", ["const:2a5000:8"]]
+ 00534250 ["COPY", "register:4050:8", ["const:2a6000:8"]]
- 00532020 bytes 8aebfff0
+ 00534250 bytes 8aebffd0
- 00532024 ["COPY", "tmp:0:8", ["const:473:8"]]
- 00532024 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00532024 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00532024 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00534254 ["COPY", "tmp:0:8", ["const:11d:8"]]
+ 00534254 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00534254 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00534254 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00532024 bytes 4acd1191
+ 00534254 bytes 4a750491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75186bc6f12171240422b7ae61286c45"></a>

### [`00532044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532044.md) → [`00534274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534274.md) FUN_00534274

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00541eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053429c",
      "incomplete_value": true,
      "site": "0053429c",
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
      "definition_site": "0053206c",
      "incomplete_value": true,
      "site": "0053206c",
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
      "00534294",
      "READ",
      [
        "storage",
        "00c9c4f0",
        null,
        "pointer"
      ]
    ],
    [
      "0053429c",
      "DATA",
      [
        "storage",
        "00c69e88",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00534294",
      "READ",
      [
        "storage",
        "00ca0210",
        null,
        "pointer"
      ]
    ],
    [
      "0053429c",
      "DATA",
      [
        "storage",
        "00c6d7a8",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00532058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532044.md#insn-00532058) · [`0053205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532044.md#insn-0053205c) · [`00532064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532044.md#insn-00532064)
- 新版 [`00534288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534274.md#insn-00534288) · [`0053428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534274.md#insn-0053428c) · [`00534294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534274.md#insn-00534294)

~~~diff
- 00532058 ["INT_ADD", "register:40f0:8", ["const:532058:8", "const:4:8"]]
- 00532058 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00534288 ["INT_ADD", "register:40f0:8", ["const:534288:8", "const:4:8"]]
+ 00534288 ["CALL", null, ["callee:00c5cae0:8"]]
- 00532058 bytes 5a9c1c94
+ 00534288 bytes 16a21c94
- 0053205c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0053428c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0053205c bytes 483b00d0
+ 0053428c bytes 683b0090
- 00532064 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4f0:8"]]
- 00532064 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00534294 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:210:8"]]
+ 00534294 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00532064 bytes 087942f9
+ 00534294 bytes 080941f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41536ed9cf4df478fd60cdda68ed3872"></a>

### [`005320d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320d4.md) → [`00534304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534304.md) FUN_00534304

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053433c",
      "incomplete_value": true,
      "site": "0053433c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053210c",
      "incomplete_value": true,
      "site": "0053210c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:727:8"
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
      "0053432c",
      "READ",
      [
        "storage",
        "002ad727",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0053432c",
      "READ",
      [
        "storage",
        "002ae3c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005320ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320d4.md#insn-005320ec) · [`005320f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320d4.md#insn-005320f0) · [`00532118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320d4.md#insn-00532118)
- 新版 [`0053431c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534304.md#insn-0053431c) · [`00534320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534304.md#insn-00534320) · [`00534348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534304.md#insn-00534348)

~~~diff
- 005320ec ["COPY", "register:4048:8", ["const:2ad000:8"]]
+ 0053431c ["COPY", "register:4048:8", ["const:2ae000:8"]]
- 005320ec bytes c9ebfff0
+ 0053431c bytes c9ebffd0
- 005320f0 ["COPY", "tmp:0:8", ["const:727:8"]]
- 005320f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005320f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005320f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00534320 ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 00534320 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00534320 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00534320 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005320f0 bytes 299d1c91
+ 00534320 bytes 29210f91
- 00532118 ["INT_ADD", "register:40f0:8", ["const:532118:8", "const:4:8"]]
- 00532118 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00534348 ["INT_ADD", "register:40f0:8", ["const:534348:8", "const:4:8"]]
+ 00534348 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00532118 bytes 2a9e1c94
+ 00534348 bytes e6a31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45f5826f5884bff6e59b448efb8b64db"></a>

### [`005321cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005321cc.md) → [`005343fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005343fc.md) FUN_005343fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md) [`0053f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f374.md) [`00540a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540a44.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md) [`005415a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415a4.md) [`00542c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542c74.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534448",
      "incomplete_value": true,
      "site": "00534454",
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
      "definition_site": "00532218",
      "incomplete_value": true,
      "site": "00532224",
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
      "0053443c",
      "READ",
      [
        "storage",
        "00c9c500",
        null,
        "pointer"
      ]
    ],
    [
      "00534454",
      "DATA",
      [
        "storage",
        "00c69f00",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "0053443c",
      "READ",
      [
        "storage",
        "00ca0220",
        null,
        "pointer"
      ]
    ],
    [
      "00534454",
      "DATA",
      [
        "storage",
        "00c6d820",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005321fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005321cc.md#insn-005321fc) · [`00532200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005321cc.md#insn-00532200) · [`0053220c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005321cc.md#insn-0053220c)
- 新版 [`0053442c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005343fc.md#insn-0053442c) · [`00534430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005343fc.md#insn-00534430) · [`0053443c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005343fc.md#insn-0053443c)

~~~diff
- 005321fc ["INT_ADD", "register:40f0:8", ["const:5321fc:8", "const:4:8"]]
- 005321fc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053442c ["INT_ADD", "register:40f0:8", ["const:53442c:8", "const:4:8"]]
+ 0053442c ["CALL", null, ["callee:00c5cae0:8"]]
- 005321fc bytes f19b1c94
+ 0053442c bytes ada11c94
- 00532200 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00534430 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00532200 bytes 483b00d0
+ 00534430 bytes 683b0090
- 0053220c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:500:8"]]
- 0053220c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0053443c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:220:8"]]
+ 0053443c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053220c bytes 088142f9
+ 0053443c bytes 081141f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b789edbce6b1de66928f907e26904aa8"></a>

### [`005323e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005323e4.md) → [`00534614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534614.md) FUN_00534614

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053463c",
      "incomplete_value": true,
      "site": "0053464c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:73e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053240c",
      "incomplete_value": true,
      "site": "0053241c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:a87:8"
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
      "0053463c",
      "READ",
      [
        "storage",
        "002b0a87",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0053463c",
      "READ",
      [
        "storage",
        "002b173e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005323fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005323e4.md#insn-005323fc) · [`00532400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005323e4.md#insn-00532400) · [`00532428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005323e4.md#insn-00532428)
- 新版 [`0053462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534614.md#insn-0053462c) · [`00534630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534614.md#insn-00534630) · [`00534658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534614.md#insn-00534658)

~~~diff
- 005323fc ["COPY", "register:4048:8", ["const:2b0000:8"]]
+ 0053462c ["COPY", "register:4048:8", ["const:2b1000:8"]]
- 005323fc bytes e9ebffd0
+ 0053462c bytes e9ebffb0
- 00532400 ["COPY", "tmp:0:8", ["const:a87:8"]]
- 00532400 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00532400 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00532400 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00534630 ["COPY", "tmp:0:8", ["const:73e:8"]]
+ 00534630 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00534630 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00534630 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00532400 bytes 291d2a91
+ 00534630 bytes 29f91c91
- 00532428 ["INT_ADD", "register:40f0:8", ["const:532428:8", "const:4:8"]]
- 00532428 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00534658 ["INT_ADD", "register:40f0:8", ["const:534658:8", "const:4:8"]]
+ 00534658 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00532428 bytes 669d1c94
+ 00534658 bytes 22a31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fb6bd4752b69cb9dddf367aad668082"></a>

### [`005324dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005324dc.md) → [`0053470c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053470c.md) FUN_0053470c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534744",
      "incomplete_value": true,
      "site": "00534744",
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
      "definition_site": "00532514",
      "incomplete_value": true,
      "site": "00532514",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00534734",
      "READ",
      [
        "storage",
        "00c9c508",
        null,
        "pointer"
      ]
    ],
    [
      "00534744",
      "DATA",
      [
        "storage",
        "00c69f78",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00534734",
      "READ",
      [
        "storage",
        "00ca0228",
        null,
        "pointer"
      ]
    ],
    [
      "00534744",
      "DATA",
      [
        "storage",
        "00c6d898",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005324f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005324dc.md#insn-005324f4) · [`005324f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005324dc.md#insn-005324f8) · [`00532504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005324dc.md#insn-00532504)
- 新版 [`00534724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053470c.md#insn-00534724) · [`00534728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053470c.md#insn-00534728) · [`00534734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053470c.md#insn-00534734)

~~~diff
- 005324f4 ["INT_ADD", "register:40f0:8", ["const:5324f4:8", "const:4:8"]]
- 005324f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00534724 ["INT_ADD", "register:40f0:8", ["const:534724:8", "const:4:8"]]
+ 00534724 ["CALL", null, ["callee:00c5cae0:8"]]
- 005324f4 bytes 339b1c94
+ 00534724 bytes efa01c94
- 005324f8 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00534728 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 005324f8 bytes 493b00d0
+ 00534728 bytes 693b0090
- 00532504 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:508:8"]]
- 00532504 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00534734 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:228:8"]]
+ 00534734 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00532504 bytes 298542f9
+ 00534734 bytes 291541f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48be738fdf45f25389a8449f297809e2"></a>

### [`005326d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md) → [`00534904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534904.md) FUN_00534904

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053493c",
      "incomplete_value": true,
      "site": "0053493c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a36:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053270c",
      "incomplete_value": true,
      "site": "0053270c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d28:8"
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
      "0053492c",
      "READ",
      [
        "storage",
        "002bed28",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0053492c",
      "READ",
      [
        "storage",
        "002bfa36",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005326ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md#insn-005326ec) · [`005326f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md#insn-005326f0) · [`00532718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md#insn-00532718)
- 新版 [`0053491c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534904.md#insn-0053491c) · [`00534920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534904.md#insn-00534920) · [`00534948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534904.md#insn-00534948)

~~~diff
- 005326ec ["COPY", "register:4048:8", ["const:2be000:8"]]
+ 0053491c ["COPY", "register:4048:8", ["const:2bf000:8"]]
- 005326ec bytes 69ecff90
+ 0053491c bytes 49ecfff0
- 005326f0 ["COPY", "tmp:0:8", ["const:d28:8"]]
- 005326f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005326f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005326f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00534920 ["COPY", "tmp:0:8", ["const:a36:8"]]
+ 00534920 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00534920 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00534920 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005326f0 bytes 29a13491
+ 00534920 bytes 29d92891
- 00532718 ["INT_ADD", "register:40f0:8", ["const:532718:8", "const:4:8"]]
- 00532718 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00534948 ["INT_ADD", "register:40f0:8", ["const:534948:8", "const:4:8"]]
+ 00534948 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00532718 bytes aa9c1c94
+ 00534948 bytes 66a21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97786256020e8e0bdb1de7ce6575fbb7"></a>

### [`0053277c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053277c.md) → [`005349ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349ac.md) FUN_005349ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005349b8",
      "incomplete_value": true,
      "site": "005349c4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:62:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00532788",
      "incomplete_value": true,
      "site": "00532794",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:3e2:8"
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
      "005349b8",
      "READ",
      [
        "storage",
        "002ab3e2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005349b8",
      "READ",
      [
        "storage",
        "002ac062",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053277c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053277c.md#insn-0053277c) · [`00532780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053277c.md#insn-00532780)
- 新版 [`005349ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349ac.md#insn-005349ac) · [`005349b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349ac.md#insn-005349b0)

~~~diff
- 0053277c ["COPY", "register:4050:8", ["const:2ab000:8"]]
+ 005349ac ["COPY", "register:4050:8", ["const:2ac000:8"]]
- 0053277c bytes caebffb0
+ 005349ac bytes caebff90
- 00532780 ["COPY", "tmp:0:8", ["const:3e2:8"]]
- 00532780 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00532780 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00532780 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005349b0 ["COPY", "tmp:0:8", ["const:62:8"]]
+ 005349b0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005349b0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005349b0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00532780 bytes 4a890f91
+ 005349b0 bytes 4a890191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b70aee32e3823c6ab3190b9408200508"></a>

### [`005327a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005327a8.md) → [`005349d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349d8.md) FUN_005349d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534a10",
      "incomplete_value": true,
      "site": "00534a10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:223:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005327e0",
      "incomplete_value": true,
      "site": "005327e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:558:8"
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
      "00534a00",
      "READ",
      [
        "storage",
        "002a6558",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00534a00",
      "READ",
      [
        "storage",
        "002a7223",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005327c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005327a8.md#insn-005327c0) · [`005327c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005327a8.md#insn-005327c4) · [`005327ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005327a8.md#insn-005327ec)
- 新版 [`005349f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349d8.md#insn-005349f0) · [`005349f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349d8.md#insn-005349f4) · [`00534a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005349d8.md#insn-00534a1c)

~~~diff
- 005327c0 ["COPY", "register:4048:8", ["const:2a6000:8"]]
+ 005349f0 ["COPY", "register:4048:8", ["const:2a7000:8"]]
- 005327c0 bytes a9ebff90
+ 005349f0 bytes 89ebfff0
- 005327c4 ["COPY", "tmp:0:8", ["const:558:8"]]
- 005327c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005327c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005327c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005349f4 ["COPY", "tmp:0:8", ["const:223:8"]]
+ 005349f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005349f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005349f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005327c4 bytes 29611591
+ 005349f4 bytes 298d0891
- 005327ec ["INT_ADD", "register:40f0:8", ["const:5327ec:8", "const:4:8"]]
- 005327ec ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00534a1c ["INT_ADD", "register:40f0:8", ["const:534a1c:8", "const:4:8"]]
+ 00534a1c ["CALL", null, ["callee:00c5d2e0:8"]]
- 005327ec bytes 759c1c94
+ 00534a1c bytes 31a21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-775fddc9c9161e4434d7dae14394fe40"></a>

### [`00532850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532850.md) → [`00534a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534a80.md) FUN_00534a80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534a8c",
      "incomplete_value": true,
      "site": "00534a9c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:c47:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053285c",
      "incomplete_value": true,
      "site": "0053286c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:f34:8"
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
      "00534a8c",
      "READ",
      [
        "storage",
        "002b8f34",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00534a8c",
      "READ",
      [
        "storage",
        "002b9c47",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00532850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532850.md#insn-00532850) · [`00532854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532850.md#insn-00532854)
- 新版 [`00534a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534a80.md#insn-00534a80) · [`00534a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534a80.md#insn-00534a84)

~~~diff
- 00532850 ["COPY", "register:4050:8", ["const:2b8000:8"]]
+ 00534a80 ["COPY", "register:4050:8", ["const:2b9000:8"]]
- 00532850 bytes 2aecffd0
+ 00534a80 bytes 2aecffb0
- 00532854 ["COPY", "tmp:0:8", ["const:f34:8"]]
- 00532854 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00532854 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00532854 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00534a84 ["COPY", "tmp:0:8", ["const:c47:8"]]
+ 00534a84 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00534a84 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00534a84 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00532854 bytes 4ad13c91
+ 00534a84 bytes 4a1d3191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a2a490ee095a80961368fb437bdae9b"></a>

### [`005328c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005328c8.md) → [`00534af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534af8.md) FUN_00534af8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534b30",
      "incomplete_value": true,
      "site": "00534b30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:438:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00532900",
      "incomplete_value": true,
      "site": "00532900",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7fa:8"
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
      "00534b20",
      "READ",
      [
        "storage",
        "002a77fa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00534b20",
      "READ",
      [
        "storage",
        "002a8438",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005328e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005328c8.md#insn-005328e0) · [`005328e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005328c8.md#insn-005328e4) · [`0053290c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005328c8.md#insn-0053290c)
- 新版 [`00534b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534af8.md#insn-00534b10) · [`00534b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534af8.md#insn-00534b14) · [`00534b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534af8.md#insn-00534b3c)

~~~diff
- 005328e0 ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 00534b10 ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 005328e0 bytes a9ebffb0
+ 00534b10 bytes a9ebff90
- 005328e4 ["COPY", "tmp:0:8", ["const:7fa:8"]]
- 005328e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005328e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005328e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00534b14 ["COPY", "tmp:0:8", ["const:438:8"]]
+ 00534b14 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00534b14 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00534b14 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005328e4 bytes 29e91f91
+ 00534b14 bytes 29e11091
- 0053290c ["INT_ADD", "register:40f0:8", ["const:53290c:8", "const:4:8"]]
- 0053290c ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00534b3c ["INT_ADD", "register:40f0:8", ["const:534b3c:8", "const:4:8"]]
+ 00534b3c ["CALL", null, ["callee:00c5d2e0:8"]]
- 0053290c bytes 2d9c1c94
+ 00534b3c bytes e9a11c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45ba4a2620435c528ca81549eef96158"></a>

### [`005329c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005329c0.md) → [`00534bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534bf0.md) FUN_00534bf0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053fe48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fe48.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542078.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534c1c",
      "incomplete_value": true,
      "site": "00534c20",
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
      "definition_site": "005329ec",
      "incomplete_value": true,
      "site": "005329f0",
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
      "00534c10",
      "READ",
      [
        "storage",
        "00c9c4f8",
        null,
        "pointer"
      ]
    ],
    [
      "00534c20",
      "DATA",
      [
        "storage",
        "00c6a0e0",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00534c10",
      "READ",
      [
        "storage",
        "00ca0218",
        null,
        "pointer"
      ]
    ],
    [
      "00534c20",
      "DATA",
      [
        "storage",
        "00c6da00",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005329d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005329c0.md#insn-005329d4) · [`005329d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005329c0.md#insn-005329d8) · [`005329e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005329c0.md#insn-005329e0)
- 新版 [`00534c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534bf0.md#insn-00534c04) · [`00534c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534bf0.md#insn-00534c08) · [`00534c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534bf0.md#insn-00534c10)

~~~diff
- 005329d4 ["INT_ADD", "register:40f0:8", ["const:5329d4:8", "const:4:8"]]
- 005329d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00534c04 ["INT_ADD", "register:40f0:8", ["const:534c04:8", "const:4:8"]]
+ 00534c04 ["CALL", null, ["callee:00c5cae0:8"]]
- 005329d4 bytes fb991c94
+ 00534c04 bytes b79f1c94
- 005329d8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00534c08 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005329d8 bytes 483b00d0
+ 00534c08 bytes 683b0090
- 005329e0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4f8:8"]]
- 005329e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00534c10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:218:8"]]
+ 00534c10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005329e0 bytes 087d42f9
+ 00534c10 bytes 080d41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bebc42c5c018c6744a04134484e32924"></a>

### [`00532c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c38.md) → [`00534e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e68.md) FUN_00534e68

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534ea0",
      "incomplete_value": true,
      "site": "00534ea0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1d7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00532c70",
      "incomplete_value": true,
      "site": "00532c70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4c4:8"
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
      "00534e90",
      "READ",
      [
        "storage",
        "002bc4c4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00534e90",
      "READ",
      [
        "storage",
        "002bd1d7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00532c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c38.md#insn-00532c50) · [`00532c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c38.md#insn-00532c54) · [`00532c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c38.md#insn-00532c7c)
- 新版 [`00534e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e68.md#insn-00534e80) · [`00534e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e68.md#insn-00534e84) · [`00534eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e68.md#insn-00534eac)

~~~diff
- 00532c50 ["COPY", "register:4048:8", ["const:2bc000:8"]]
+ 00534e80 ["COPY", "register:4048:8", ["const:2bd000:8"]]
- 00532c50 bytes 49ecffd0
+ 00534e80 bytes 49ecffb0
- 00532c54 ["COPY", "tmp:0:8", ["const:4c4:8"]]
- 00532c54 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00532c54 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00532c54 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00534e84 ["COPY", "tmp:0:8", ["const:1d7:8"]]
+ 00534e84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00534e84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00534e84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00532c54 bytes 29111391
+ 00534e84 bytes 295d0791
- 00532c7c ["INT_ADD", "register:40f0:8", ["const:532c7c:8", "const:4:8"]]
- 00532c7c ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00534eac ["INT_ADD", "register:40f0:8", ["const:534eac:8", "const:4:8"]]
+ 00534eac ["CALL", null, ["callee:00c5d2e0:8"]]
- 00532c7c bytes 519b1c94
+ 00534eac bytes 0da11c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f945b40bdf7a6f393624507807e81f6"></a>

### [`00532d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d30.md) → [`00534f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534f60.md) FUN_00534f60

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053ccb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053eee0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00534f90",
      "incomplete_value": false,
      "site": "00534f90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00532d60",
      "incomplete_value": false,
      "site": "00532d60",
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
            "const:1a0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00534f90",
      "incomplete_value": true,
      "site": "00534f90",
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
      "definition_site": "00532d60",
      "incomplete_value": true,
      "site": "00532d60",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00534f88",
      "READ",
      [
        "storage",
        "00c9c518",
        null,
        "pointer"
      ]
    ],
    [
      "00534f90",
      "DATA",
      [
        "storage",
        "00c6a1a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00534f90",
      "DATA",
      [
        "storage",
        "00c6a158",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00534f88",
      "READ",
      [
        "storage",
        "00ca0238",
        null,
        "pointer"
      ]
    ],
    [
      "00534f90",
      "DATA",
      [
        "storage",
        "00c6dac0",
        null,
        "undefined *"
      ]
    ],
    [
      "00534f90",
      "DATA",
      [
        "storage",
        "00c6da78",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00532d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d30.md#insn-00532d44) · [`00532d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d30.md#insn-00532d48) · [`00532d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d30.md#insn-00532d50)
- 新版 [`00534f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534f60.md#insn-00534f74) · [`00534f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534f60.md#insn-00534f78) · [`00534f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534f60.md#insn-00534f80)

~~~diff
- 00532d44 ["INT_ADD", "register:40f0:8", ["const:532d44:8", "const:4:8"]]
- 00532d44 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00534f74 ["INT_ADD", "register:40f0:8", ["const:534f74:8", "const:4:8"]]
+ 00534f74 ["CALL", null, ["callee:00c5cae0:8"]]
- 00532d44 bytes 1f991c94
+ 00534f74 bytes db9e1c94
- 00532d48 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00534f78 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00532d48 bytes 483b00d0
+ 00534f78 bytes 683b0090
- 00532d50 ["COPY", "register:4048:8", ["const:c6a000:8"]]
+ 00534f80 ["COPY", "register:4048:8", ["const:c6d000:8"]]
- 00532d50 bytes c9390090
+ 00534f80 bytes c93900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5157d8f112ae9e13e4bfa5de3fbabd7"></a>

### [`00532ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532ea4.md) → [`005350d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005350d4.md) FUN_005350d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.74% / 新版 90.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053511c",
      "incomplete_value": true,
      "site": "0053511c",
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
      "definition_site": "00532eec",
      "incomplete_value": true,
      "site": "00532eec",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0053511c",
      "incomplete_value": true,
      "site": "0053511c",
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
      "definition_site": "00532eec",
      "incomplete_value": true,
      "site": "00532eec",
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
      "00535100",
      "READ",
      [
        "storage",
        "00c9c510",
        null,
        "pointer"
      ]
    ],
    [
      "00535104",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0053511c",
      "DATA",
      [
        "storage",
        "00c6a218",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00535100",
      "READ",
      [
        "storage",
        "00ca0230",
        null,
        "pointer"
      ]
    ],
    [
      "00535104",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0053511c",
      "DATA",
      [
        "storage",
        "00c6db38",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00532ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532ea4.md#insn-00532ec0) · [`00532ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532ea4.md#insn-00532ec4) · [`00532ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532ea4.md#insn-00532ec8)
- 新版 [`005350f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005350d4.md#insn-005350f0) · [`005350f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005350d4.md#insn-005350f4) · [`005350f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005350d4.md#insn-005350f8)

~~~diff
- 00532ec0 ["INT_ADD", "register:40f0:8", ["const:532ec0:8", "const:4:8"]]
- 00532ec0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005350f0 ["INT_ADD", "register:40f0:8", ["const:5350f0:8", "const:4:8"]]
+ 005350f0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00532ec0 bytes c0981c94
+ 005350f0 bytes 7c9e1c94
- 00532ec4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005350f4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00532ec4 bytes 483b00d0
+ 005350f4 bytes 483b00f0
- 00532ec8 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 005350f8 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00532ec8 bytes 493b00d0
+ 005350f8 bytes 493b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a41dc5dfaf73ce167a4b5cacc867df1"></a>

### [`005330f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330f0.md) → [`00535320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535320.md) FUN_00535320

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540088.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005422b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005422b8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "0053534c",
      "incomplete_value": false,
      "site": "0053534c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053311c",
      "incomplete_value": false,
      "site": "0053311c",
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
            "const:e8:8"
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
      "0053534c",
      "DATA",
      [
        "storage",
        "00c680e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0053534c",
      "DATA",
      [
        "storage",
        "00c6ba08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330f0.md#insn-00533108) · [`00533110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330f0.md#insn-00533110) · [`00533114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330f0.md#insn-00533114)
- 新版 [`00535338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535320.md#insn-00535338) · [`00535340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535320.md#insn-00535340) · [`00535344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535320.md#insn-00535344)

~~~diff
- 00533108 ["INT_ADD", "register:40f0:8", ["const:533108:8", "const:4:8"]]
- 00533108 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00535338 ["INT_ADD", "register:40f0:8", ["const:535338:8", "const:4:8"]]
+ 00535338 ["CALL", null, ["callee:00c5cae0:8"]]
- 00533108 bytes 2e981c94
+ 00535338 bytes ea9d1c94
- 00533110 ["COPY", "register:4040:8", ["const:c68000:8"]]
+ 00535340 ["COPY", "register:4040:8", ["const:c6b000:8"]]
- 00533110 bytes a83900b0
+ 00535340 bytes a83900d0
- 00533114 ["COPY", "tmp:0:8", ["const:e8:8"]]
- 00533114 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00533114 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00533114 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00535344 ["COPY", "tmp:0:8", ["const:a08:8"]]
+ 00535344 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00535344 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00535344 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00533114 bytes 08a10391
+ 00535344 bytes 08212891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2722e3fc70575bc9de1a51455797b7f5"></a>

### [`005331ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md) → [`0053541c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/0053541c.md) FUN_0053541c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005332bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332bc.md) · 呼出先 4件 [`004dea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004dea58.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`005354ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005354ec.md) · 呼出先 4件 [`004e0c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e0/004e0c88.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00535484",
      "incomplete_value": true,
      "site": "00535484",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533254",
      "incomplete_value": true,
      "site": "00533254",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005354c0",
      "incomplete_value": true,
      "site": "005354c0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533290",
      "incomplete_value": true,
      "site": "00533290",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00535474",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005354b0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00535474",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005354b0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md#insn-00533254) · [`00533290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md#insn-00533290) · [`00533208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md#insn-00533208)
- 新版 [`00535484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/0053541c.md#insn-00535484) · [`005354c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/0053541c.md#insn-005354c0) · [`00535438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/0053541c.md#insn-00535438)

~~~diff
- 00533254 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533254 ["INT_ADD", "register:40f0:8", ["const:533254:8", "const:4:8"]]
- 00533254 ["CALLIND", null, ["register:0:8"]]
+ 00535484 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535484 ["INT_ADD", "register:40f0:8", ["const:535484:8", "const:4:8"]]
+ 00535484 ["CALLIND", null, ["register:0:8"]]
- 00533254 bytes 20013fd6
+ 00535484 bytes 20013fd6
- 00533290 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533290 ["INT_ADD", "register:40f0:8", ["const:533290:8", "const:4:8"]]
- 00533290 ["CALLIND", null, ["register:0:8"]]
+ 005354c0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005354c0 ["INT_ADD", "register:40f0:8", ["const:5354c0:8", "const:4:8"]]
+ 005354c0 ["CALLIND", null, ["register:0:8"]]
- 00533290 bytes 20013fd6
+ 005354c0 bytes 20013fd6
- 00533208 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 00535438 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00533208 bytes b53900b0
+ 00535438 bytes b53900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b547ecc2fbc832f447c25420c372bb9"></a>

### [`00533328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md) → [`00535558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535558.md) FUN_00535558

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0053349c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053349c.md) · 呼出先 4件 [`004dea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004dea58.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`005356cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005356cc.md) · 呼出先 4件 [`004e0c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e0/004e0c88.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 88.64% / 新版 88.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005355c0",
      "incomplete_value": true,
      "site": "005355c0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533390",
      "incomplete_value": true,
      "site": "00533390",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00535604",
      "incomplete_value": true,
      "site": "00535604",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005333d4",
      "incomplete_value": true,
      "site": "005333d4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00535630",
      "incomplete_value": true,
      "site": "00535630",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533400",
      "incomplete_value": true,
      "site": "00533400",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005355b0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005355f4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00535620",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005355b0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005355f4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00535620",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md#insn-00533390) · [`005333d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md#insn-005333d4) · [`00533400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md#insn-00533400)
- 新版 [`005355c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535558.md#insn-005355c0) · [`00535604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535558.md#insn-00535604) · [`00535630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535558.md#insn-00535630)

~~~diff
- 00533390 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533390 ["INT_ADD", "register:40f0:8", ["const:533390:8", "const:4:8"]]
- 00533390 ["CALLIND", null, ["register:0:8"]]
+ 005355c0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005355c0 ["INT_ADD", "register:40f0:8", ["const:5355c0:8", "const:4:8"]]
+ 005355c0 ["CALLIND", null, ["register:0:8"]]
- 00533390 bytes 20013fd6
+ 005355c0 bytes 20013fd6
- 005333d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005333d4 ["INT_ADD", "register:40f0:8", ["const:5333d4:8", "const:4:8"]]
- 005333d4 ["CALLIND", null, ["register:0:8"]]
+ 00535604 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535604 ["INT_ADD", "register:40f0:8", ["const:535604:8", "const:4:8"]]
+ 00535604 ["CALLIND", null, ["register:0:8"]]
- 005333d4 bytes 20013fd6
+ 00535604 bytes 20013fd6
- 00533400 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533400 ["INT_ADD", "register:40f0:8", ["const:533400:8", "const:4:8"]]
- 00533400 ["CALLIND", null, ["register:0:8"]]
+ 00535630 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535630 ["INT_ADD", "register:40f0:8", ["const:535630:8", "const:4:8"]]
+ 00535630 ["CALLIND", null, ["register:0:8"]]
- 00533400 bytes 20013fd6
+ 00535630 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14e0c6a0db7010cdd426b5dd2904f21d"></a>

### [`005337d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005337d0.md) → [`00535a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535a00.md) FUN_00535a00

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.38% / 新版 90.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00535aa4",
      "incomplete_value": true,
      "site": "00535aa4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a47:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533874",
      "incomplete_value": true,
      "site": "00533874",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00535a40",
      "incomplete_value": false,
      "site": "00535a48",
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
            "const:c12:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533810",
      "incomplete_value": false,
      "site": "00533818",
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
            "const:f25:8"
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
      "definition_site": "00535a50",
      "incomplete_value": false,
      "site": "00535a58",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533820",
      "incomplete_value": false,
      "site": "00533828",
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
            "const:318:8"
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
      "00535a40",
      "PARAM",
      [
        "storage",
        "002bff25",
        null,
        "string"
      ]
    ],
    [
      "00535a50",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ],
    [
      "00535a94",
      "READ",
      [
        "storage",
        "002a8de8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00535a40",
      "PARAM",
      [
        "storage",
        "002c0c12",
        null,
        null
      ]
    ],
    [
      "00535a50",
      "PARAM",
      [
        "storage",
        "002abf98",
        null,
        null
      ]
    ],
    [
      "00535a94",
      "READ",
      [
        "storage",
        "002a9a47",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005337d0.md#insn-00533818) · [`00533828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005337d0.md#insn-00533828) · [`0053380c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005337d0.md#insn-0053380c)
- 新版 [`00535a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535a00.md#insn-00535a48) · [`00535a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535a00.md#insn-00535a58) · [`00535a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535a00.md#insn-00535a3c)

~~~diff
- 00533818 ["INT_ADD", "register:40f0:8", ["const:533818:8", "const:4:8"]]
- 00533818 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00535a48 ["INT_ADD", "register:40f0:8", ["const:535a48:8", "const:4:8"]]
+ 00535a48 ["CALL", null, ["callee:00c5cd00:8"]]
- 00533818 bytes f2961c94
+ 00535a48 bytes ae9c1c94
- 00533828 ["INT_ADD", "register:40f0:8", ["const:533828:8", "const:4:8"]]
- 00533828 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00535a58 ["INT_ADD", "register:40f0:8", ["const:535a58:8", "const:4:8"]]
+ 00535a58 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00533828 bytes 9e961c94
+ 00535a58 bytes 5a9c1c94
- 0053380c ["COPY", "register:4000:8", ["const:2bf000:8"]]
+ 00535a3c ["COPY", "register:4000:8", ["const:2c0000:8"]]
- 0053380c bytes 60ecff90
+ 00535a3c bytes 40ecfff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2627770c61d7a1e4a6ad328cd63c0e4d"></a>

### [`00533adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533adc.md) → [`00535d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535d0c.md) FUN_00535d0c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00533ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ba8.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00535dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535dd8.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.84% / 新版 91.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00535d74",
      "incomplete_value": true,
      "site": "00535d78",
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
      "definition_site": "00533b44",
      "incomplete_value": true,
      "site": "00533b48",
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00535d5c",
      "incomplete_value": true,
      "site": "00535d5c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533b2c",
      "incomplete_value": true,
      "site": "00533b2c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "00535da8",
      "incomplete_value": true,
      "site": "00535da8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533b78",
      "incomplete_value": true,
      "site": "00533b78",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00535d4c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00535d6c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "00535d78",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00535d4c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00535d6c",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "00535d78",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533adc.md#insn-00533b2c) · [`00533b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533adc.md#insn-00533b78) · [`00533b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533adc.md#insn-00533b04)
- 新版 [`00535d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535d0c.md#insn-00535d5c) · [`00535da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535d0c.md#insn-00535da8) · [`00535d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535d0c.md#insn-00535d34)

~~~diff
- 00533b2c ["COPY", "register:0:8", ["register:4048:8"]]
- 00533b2c ["INT_ADD", "register:40f0:8", ["const:533b2c:8", "const:4:8"]]
- 00533b2c ["CALLIND", null, ["register:0:8"]]
+ 00535d5c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535d5c ["INT_ADD", "register:40f0:8", ["const:535d5c:8", "const:4:8"]]
+ 00535d5c ["CALLIND", null, ["register:0:8"]]
- 00533b2c bytes 20013fd6
+ 00535d5c bytes 20013fd6
- 00533b78 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533b78 ["INT_ADD", "register:40f0:8", ["const:533b78:8", "const:4:8"]]
- 00533b78 ["CALLIND", null, ["register:0:8"]]
+ 00535da8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535da8 ["INT_ADD", "register:40f0:8", ["const:535da8:8", "const:4:8"]]
+ 00535da8 ["CALLIND", null, ["register:0:8"]]
- 00533b78 bytes 20013fd6
+ 00535da8 bytes 20013fd6
- 00533b04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00533b04 ["INT_ADD", "register:40f0:8", ["const:533b04:8", "const:4:8"]]
- 00533b04 ["CALLIND", null, ["register:0:8"]]
+ 00535d34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00535d34 ["INT_ADD", "register:40f0:8", ["const:535d34:8", "const:4:8"]]
+ 00535d34 ["CALLIND", null, ["register:0:8"]]
- 00533b04 bytes 00013fd6
+ 00535d34 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f92a8c1985a11ef71752e823295153e6"></a>

### [`00533c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533c20.md) → [`00535e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535e50.md) FUN_00535e50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00535e6c",
      "incomplete_value": true,
      "site": "00535e70",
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
      "definition_site": "00533c3c",
      "incomplete_value": true,
      "site": "00533c40",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00535ea4",
      "incomplete_value": true,
      "site": "00535ea4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533c74",
      "incomplete_value": true,
      "site": "00533c74",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00535e64",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "00535e70",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00535e94",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00535e64",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "00535e70",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00535e94",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533c20.md#insn-00533c74) · [`00533c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533c20.md#insn-00533c2c) · [`00533c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533c20.md#insn-00533c34)
- 新版 [`00535ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535e50.md#insn-00535ea4) · [`00535e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535e50.md#insn-00535e5c) · [`00535e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535e50.md#insn-00535e64)

~~~diff
- 00533c74 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533c74 ["INT_ADD", "register:40f0:8", ["const:533c74:8", "const:4:8"]]
- 00533c74 ["CALLIND", null, ["register:0:8"]]
+ 00535ea4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535ea4 ["INT_ADD", "register:40f0:8", ["const:535ea4:8", "const:4:8"]]
+ 00535ea4 ["CALLIND", null, ["register:0:8"]]
- 00533c74 bytes 20013fd6
+ 00535ea4 bytes 20013fd6
- 00533c2c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00535e5c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00533c2c bytes 483b00b0
+ 00535e5c bytes 483b00d0
- 00533c34 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 00533c34 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00535e64 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 00535e64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00533c34 bytes 08d140f9
+ 00535e64 bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9391b1978548149efd338cf54c6a8db5"></a>

### [`00533ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ca0.md) → [`00535ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535ed0.md) FUN_00535ed0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00535eec",
      "incomplete_value": true,
      "site": "00535ef0",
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
      "definition_site": "00533cbc",
      "incomplete_value": true,
      "site": "00533cc0",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00535f24",
      "incomplete_value": true,
      "site": "00535f24",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533cf4",
      "incomplete_value": true,
      "site": "00533cf4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00535ee4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "00535ef0",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00535f14",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00535ee4",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "00535ef0",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00535f14",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ca0.md#insn-00533cf4) · [`00533cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ca0.md#insn-00533cac) · [`00533cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ca0.md#insn-00533cb4)
- 新版 [`00535f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535ed0.md#insn-00535f24) · [`00535edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535ed0.md#insn-00535edc) · [`00535ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535ed0.md#insn-00535ee4)

~~~diff
- 00533cf4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533cf4 ["INT_ADD", "register:40f0:8", ["const:533cf4:8", "const:4:8"]]
- 00533cf4 ["CALLIND", null, ["register:0:8"]]
+ 00535f24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535f24 ["INT_ADD", "register:40f0:8", ["const:535f24:8", "const:4:8"]]
+ 00535f24 ["CALLIND", null, ["register:0:8"]]
- 00533cf4 bytes 20013fd6
+ 00535f24 bytes 20013fd6
- 00533cac ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00535edc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00533cac bytes 483b00b0
+ 00535edc bytes 483b00d0
- 00533cb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 00533cb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00535ee4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 00535ee4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00533cb4 bytes 08d140f9
+ 00535ee4 bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f78b69049fd38e024693c84b9b0c86d7"></a>

### [`00533d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md) → [`00535f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535f44.md) FUN_00535f44

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00533e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e30.md) [`00533e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e54.md) [`00533e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e5c.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 3件 [`00536060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536060.md) [`00536084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536084.md) [`0053608c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053608c.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.18% / 新版 91.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00535fbc",
      "incomplete_value": true,
      "site": "00535fc0",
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
      "definition_site": "00533d8c",
      "incomplete_value": true,
      "site": "00533d90",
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
    "kind": "store_value",
    "new": {
      "definition_site": "00535ff8",
      "incomplete_value": true,
      "site": "00535ffc",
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
      "definition_site": "00533dc8",
      "incomplete_value": true,
      "site": "00533dcc",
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00535f7c",
      "incomplete_value": true,
      "site": "00535f7c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533d4c",
      "incomplete_value": true,
      "site": "00533d4c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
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
      "00535f6c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00535fb4",
      "READ",
      [
        "storage",
        "00c9c1d0",
        null,
        "pointer"
      ]
    ],
    [
      "00535fc0",
      "DATA",
      [
        "storage",
        "00c67bd8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00535f6c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00535fb4",
      "READ",
      [
        "storage",
        "00c9fef0",
        null,
        "pointer"
      ]
    ],
    [
      "00535fc0",
      "DATA",
      [
        "storage",
        "00c6b4f8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md#insn-00533d4c) · [`00533db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md#insn-00533db0) · [`00533dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md#insn-00533dfc)
- 新版 [`00535f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535f44.md#insn-00535f7c) · [`00535fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535f44.md#insn-00535fe0) · [`0053602c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535f44.md#insn-0053602c)

~~~diff
- 00533d4c ["COPY", "register:0:8", ["register:4048:8"]]
- 00533d4c ["INT_ADD", "register:40f0:8", ["const:533d4c:8", "const:4:8"]]
- 00533d4c ["CALLIND", null, ["register:0:8"]]
+ 00535f7c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535f7c ["INT_ADD", "register:40f0:8", ["const:535f7c:8", "const:4:8"]]
+ 00535f7c ["CALLIND", null, ["register:0:8"]]
- 00533d4c bytes 20013fd6
+ 00535f7c bytes 20013fd6
- 00533db0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533db0 ["INT_ADD", "register:40f0:8", ["const:533db0:8", "const:4:8"]]
- 00533db0 ["CALLIND", null, ["register:0:8"]]
+ 00535fe0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535fe0 ["INT_ADD", "register:40f0:8", ["const:535fe0:8", "const:4:8"]]
+ 00535fe0 ["CALLIND", null, ["register:0:8"]]
- 00533db0 bytes 20013fd6
+ 00535fe0 bytes 20013fd6
- 00533dfc ["COPY", "register:0:8", ["register:4048:8"]]
- 00533dfc ["INT_ADD", "register:40f0:8", ["const:533dfc:8", "const:4:8"]]
- 00533dfc ["CALLIND", null, ["register:0:8"]]
+ 0053602c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0053602c ["INT_ADD", "register:40f0:8", ["const:53602c:8", "const:4:8"]]
+ 0053602c ["CALLIND", null, ["register:0:8"]]
- 00533dfc bytes 20013fd6
+ 0053602c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d07bebb43d15fb87054034c5384d71ab"></a>

### [`00533eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533eb8.md) → [`005360e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005360e8.md) FUN_005360e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.24% / 新版 90.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00536120",
      "incomplete_value": true,
      "site": "00536120",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533ef0",
      "incomplete_value": true,
      "site": "00533ef0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0053614c",
      "incomplete_value": true,
      "site": "0053614c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533f1c",
      "incomplete_value": true,
      "site": "00533f1c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00536110",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0053613c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536110",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0053613c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533eb8.md#insn-00533ef0) · [`00533f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533eb8.md#insn-00533f1c) · [`00533ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533eb8.md#insn-00533ed0)
- 新版 [`00536120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005360e8.md#insn-00536120) · [`0053614c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005360e8.md#insn-0053614c) · [`00536100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005360e8.md#insn-00536100)

~~~diff
- 00533ef0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533ef0 ["INT_ADD", "register:40f0:8", ["const:533ef0:8", "const:4:8"]]
- 00533ef0 ["CALLIND", null, ["register:0:8"]]
+ 00536120 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00536120 ["INT_ADD", "register:40f0:8", ["const:536120:8", "const:4:8"]]
+ 00536120 ["CALLIND", null, ["register:0:8"]]
- 00533ef0 bytes 20013fd6
+ 00536120 bytes 20013fd6
- 00533f1c ["COPY", "register:0:8", ["register:4048:8"]]
- 00533f1c ["INT_ADD", "register:40f0:8", ["const:533f1c:8", "const:4:8"]]
- 00533f1c ["CALLIND", null, ["register:0:8"]]
+ 0053614c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0053614c ["INT_ADD", "register:40f0:8", ["const:53614c:8", "const:4:8"]]
+ 0053614c ["CALLIND", null, ["register:0:8"]]
- 00533f1c bytes 20013fd6
+ 0053614c bytes 20013fd6
- 00533ed0 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 00536100 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00533ed0 bytes b53900b0
+ 00536100 bytes b53900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-967b6587fdb9063d04d0404e512ade03"></a>

### [`00533f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533f64.md) → [`00536194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536194.md) FUN_00536194

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005361cc",
      "incomplete_value": true,
      "site": "005361cc",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533f9c",
      "incomplete_value": true,
      "site": "00533f9c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005361f8",
      "incomplete_value": true,
      "site": "005361f8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00533fc8",
      "incomplete_value": true,
      "site": "00533fc8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "005361bc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005361e8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005361bc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005361e8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00533f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533f64.md#insn-00533f9c) · [`00533fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533f64.md#insn-00533fc8) · [`00533f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533f64.md#insn-00533f7c)
- 新版 [`005361cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536194.md#insn-005361cc) · [`005361f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536194.md#insn-005361f8) · [`005361ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536194.md#insn-005361ac)

~~~diff
- 00533f9c ["COPY", "register:0:8", ["register:4048:8"]]
- 00533f9c ["INT_ADD", "register:40f0:8", ["const:533f9c:8", "const:4:8"]]
- 00533f9c ["CALLIND", null, ["register:0:8"]]
+ 005361cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005361cc ["INT_ADD", "register:40f0:8", ["const:5361cc:8", "const:4:8"]]
+ 005361cc ["CALLIND", null, ["register:0:8"]]
- 00533f9c bytes 20013fd6
+ 005361cc bytes 20013fd6
- 00533fc8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533fc8 ["INT_ADD", "register:40f0:8", ["const:533fc8:8", "const:4:8"]]
- 00533fc8 ["CALLIND", null, ["register:0:8"]]
+ 005361f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005361f8 ["INT_ADD", "register:40f0:8", ["const:5361f8:8", "const:4:8"]]
+ 005361f8 ["CALLIND", null, ["register:0:8"]]
- 00533fc8 bytes 20013fd6
+ 005361f8 bytes 20013fd6
- 00533f7c ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 005361ac ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00533f7c bytes b53900b0
+ 005361ac bytes b53900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef172d907b2a3c3b860d8677374e3cdd"></a>

### [`00534008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534008.md) → [`00536238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536238.md) FUN_00536238

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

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
      "definition_site": "005362e0",
      "incomplete_value": true,
      "site": "005362ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005340b0",
      "incomplete_value": true,
      "site": "005340bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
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
      "definition_site": "005362dc",
      "incomplete_value": false,
      "site": "005362ec",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "005340ac",
      "incomplete_value": false,
      "site": "005340bc",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "005362dc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005362e0",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "005362e0",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005362dc",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005362e0",
      "READ",
      [
        "storage",
        "00c9fe90",
        null,
        "pointer"
      ]
    ],
    [
      "005362e0",
      "PARAM",
      [
        "storage",
        "00c6b100",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005340bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534008.md#insn-005340bc) · [`00534060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534008.md#insn-00534060) · [`00534078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534008.md#insn-00534078)
- 新版 [`005362ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536238.md#insn-005362ec) · [`00536290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536238.md#insn-00536290) · [`005362a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536238.md#insn-005362a8)

~~~diff
- 005340bc ["INT_ADD", "register:40f0:8", ["const:5340bc:8", "const:4:8"]]
- 005340bc ["CALL", null, ["callee:00c5cb60:8"]]
+ 005362ec ["INT_ADD", "register:40f0:8", ["const:5362ec:8", "const:4:8"]]
+ 005362ec ["CALL", null, ["callee:00c5cb60:8"]]
- 005340bc bytes 61941c94
+ 005362ec bytes 1d9a1c94
- 00534060 ["INT_ADD", "register:40f0:8", ["const:534060:8", "const:4:8"]]
- 00534060 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00536290 ["INT_ADD", "register:40f0:8", ["const:536290:8", "const:4:8"]]
+ 00536290 ["CALL", null, ["callee:00c5cb40:8"]]
- 00534060 bytes 70941c94
+ 00536290 bytes 2c9a1c94
- 00534078 ["COPY", "register:0:8", ["register:4048:8"]]
- 00534078 ["INT_ADD", "register:40f0:8", ["const:534078:8", "const:4:8"]]
- 00534078 ["CALLIND", null, ["register:0:8"]]
+ 005362a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005362a8 ["INT_ADD", "register:40f0:8", ["const:5362a8:8", "const:4:8"]]
+ 005362a8 ["CALLIND", null, ["register:0:8"]]
- 00534078 bytes 20013fd6
+ 005362a8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b053244306c1633c1e6aa0788833cd67"></a>

### [`0053415c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053415c.md) → [`0053638c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053638c.md) FUN_0053638c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.24% / 新版 90.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005363c4",
      "incomplete_value": true,
      "site": "005363c4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534194",
      "incomplete_value": true,
      "site": "00534194",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005363f0",
      "incomplete_value": true,
      "site": "005363f0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005341c0",
      "incomplete_value": true,
      "site": "005341c0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "005363b4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005363e0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005363b4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005363e0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053415c.md#insn-00534194) · [`005341c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053415c.md#insn-005341c0) · [`00534174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053415c.md#insn-00534174)
- 新版 [`005363c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053638c.md#insn-005363c4) · [`005363f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053638c.md#insn-005363f0) · [`005363a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053638c.md#insn-005363a4)

~~~diff
- 00534194 ["COPY", "register:0:8", ["register:4048:8"]]
- 00534194 ["INT_ADD", "register:40f0:8", ["const:534194:8", "const:4:8"]]
- 00534194 ["CALLIND", null, ["register:0:8"]]
+ 005363c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005363c4 ["INT_ADD", "register:40f0:8", ["const:5363c4:8", "const:4:8"]]
+ 005363c4 ["CALLIND", null, ["register:0:8"]]
- 00534194 bytes 20013fd6
+ 005363c4 bytes 20013fd6
- 005341c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005341c0 ["INT_ADD", "register:40f0:8", ["const:5341c0:8", "const:4:8"]]
- 005341c0 ["CALLIND", null, ["register:0:8"]]
+ 005363f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005363f0 ["INT_ADD", "register:40f0:8", ["const:5363f0:8", "const:4:8"]]
+ 005363f0 ["CALLIND", null, ["register:0:8"]]
- 005341c0 bytes 20013fd6
+ 005363f0 bytes 20013fd6
- 00534174 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 005363a4 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00534174 bytes b5390090
+ 005363a4 bytes b53900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a74ab184d70664fec4bb8927a67cc82"></a>

### [`00534208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534208.md) → [`00536438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536438.md) FUN_00536438

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00536470",
      "incomplete_value": true,
      "site": "00536470",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534240",
      "incomplete_value": true,
      "site": "00534240",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0053649c",
      "incomplete_value": true,
      "site": "0053649c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053426c",
      "incomplete_value": true,
      "site": "0053426c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00536460",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0053648c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536460",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0053648c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534208.md#insn-00534240) · [`0053426c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534208.md#insn-0053426c) · [`00534220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534208.md#insn-00534220)
- 新版 [`00536470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536438.md#insn-00536470) · [`0053649c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536438.md#insn-0053649c) · [`00536450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536438.md#insn-00536450)

~~~diff
- 00534240 ["COPY", "register:0:8", ["register:4048:8"]]
- 00534240 ["INT_ADD", "register:40f0:8", ["const:534240:8", "const:4:8"]]
- 00534240 ["CALLIND", null, ["register:0:8"]]
+ 00536470 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00536470 ["INT_ADD", "register:40f0:8", ["const:536470:8", "const:4:8"]]
+ 00536470 ["CALLIND", null, ["register:0:8"]]
- 00534240 bytes 20013fd6
+ 00536470 bytes 20013fd6
- 0053426c ["COPY", "register:0:8", ["register:4048:8"]]
- 0053426c ["INT_ADD", "register:40f0:8", ["const:53426c:8", "const:4:8"]]
- 0053426c ["CALLIND", null, ["register:0:8"]]
+ 0053649c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0053649c ["INT_ADD", "register:40f0:8", ["const:53649c:8", "const:4:8"]]
+ 0053649c ["CALLIND", null, ["register:0:8"]]
- 0053426c bytes 20013fd6
+ 0053649c bytes 20013fd6
- 00534220 ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 00536450 ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00534220 bytes b5390090
+ 00536450 bytes b53900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f156d4c3d5f8bebf87c6a54339b40d29"></a>

### [`005343ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005343ac.md) → [`005365dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005365dc.md) FUN_005365dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005365f4",
      "incomplete_value": false,
      "site": "005365f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005343c4",
      "incomplete_value": false,
      "site": "005343c8",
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
            "const:198:8"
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
      "005365f8",
      "DATA",
      [
        "storage",
        "00c68198",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005365f8",
      "DATA",
      [
        "storage",
        "00c6bab8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005343c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005343ac.md#insn-005343c0) · [`005343c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005343ac.md#insn-005343c4) · [`005343d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005343ac.md#insn-005343d4)
- 新版 [`005365f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005365dc.md#insn-005365f0) · [`005365f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005365dc.md#insn-005365f4) · [`00536604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005365dc.md#insn-00536604)

~~~diff
- 005343c0 ["COPY", "register:4048:8", ["const:c68000:8"]]
+ 005365f0 ["COPY", "register:4048:8", ["const:c6b000:8"]]
- 005343c0 bytes a9390090
+ 005365f0 bytes a93900b0
- 005343c4 ["COPY", "tmp:0:8", ["const:198:8"]]
- 005343c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005343c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005343c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005365f4 ["COPY", "tmp:0:8", ["const:ab8:8"]]
+ 005365f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005365f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005365f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005343c4 bytes 29610691
+ 005365f4 bytes 29e12a91
- 005343d4 ["INT_ADD", "register:40f0:8", ["const:5343d4:8", "const:4:8"]]
- 005343d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00536604 ["INT_ADD", "register:40f0:8", ["const:536604:8", "const:4:8"]]
+ 00536604 ["CALL", null, ["callee:00c5cb00:8"]]
- 005343d4 bytes 83931c94
+ 00536604 bytes 3f991c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2557fa4bfbde475bd5abdcac4d4b98d9"></a>

### [`00534410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534410.md) → [`00536640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536640.md) FUN_00536640

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59af0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d410.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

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
      "definition_site": "00536688",
      "incomplete_value": true,
      "site": "00536688",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1f2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534458",
      "incomplete_value": true,
      "site": "00534458",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:49d:8"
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
      "definition_site": "005366b4",
      "incomplete_value": true,
      "site": "005366c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534484",
      "incomplete_value": true,
      "site": "00534490",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b8:8"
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
      "definition_site": "005366b0",
      "incomplete_value": false,
      "site": "005366c0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00534480",
      "incomplete_value": false,
      "site": "00534490",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "00536674",
      "READ",
      [
        "storage",
        "002b749d",
        null,
        "string"
      ]
    ],
    [
      "005366b0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005366b4",
      "READ",
      [
        "storage",
        "00c9c0b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536674",
      "READ",
      [
        "storage",
        "002b81f2",
        null,
        "string"
      ]
    ],
    [
      "005366b0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005366b4",
      "READ",
      [
        "storage",
        "00c9fdd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534410.md#insn-00534490) · [`00534434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534410.md#insn-00534434) · [`00534438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534410.md#insn-00534438)
- 新版 [`005366c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536640.md#insn-005366c0) · [`00536664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536640.md#insn-00536664) · [`00536668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536640.md#insn-00536668)

~~~diff
- 00534490 ["INT_ADD", "register:40f0:8", ["const:534490:8", "const:4:8"]]
- 00534490 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005366c0 ["INT_ADD", "register:40f0:8", ["const:5366c0:8", "const:4:8"]]
+ 005366c0 ["CALL", null, ["callee:00c5cb60:8"]]
- 00534490 bytes 6c931c94
+ 005366c0 bytes 28991c94
- 00534434 ["INT_ADD", "register:40f0:8", ["const:534434:8", "const:4:8"]]
- 00534434 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00536664 ["INT_ADD", "register:40f0:8", ["const:536664:8", "const:4:8"]]
+ 00536664 ["CALL", null, ["callee:00c5cb40:8"]]
- 00534434 bytes 7b931c94
+ 00536664 bytes 37991c94
- 00534438 ["COPY", "register:4048:8", ["const:2b7000:8"]]
+ 00536668 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 00534438 bytes 09ecfff0
+ 00536668 bytes 09ecffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9131ad2151955ba8c8e667e27214b1f"></a>

### [`005344d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005344d8.md) → [`00536708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536708.md) FUN_00536708

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00536720",
      "incomplete_value": false,
      "site": "00536724",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005344f0",
      "incomplete_value": false,
      "site": "005344f4",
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
            "const:1e8:8"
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
      "00536724",
      "DATA",
      [
        "storage",
        "00c681e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00536724",
      "DATA",
      [
        "storage",
        "00c6bb08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005344ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005344d8.md#insn-005344ec) · [`005344f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005344d8.md#insn-005344f0) · [`00534500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005344d8.md#insn-00534500)
- 新版 [`0053671c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536708.md#insn-0053671c) · [`00536720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536708.md#insn-00536720) · [`00536730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536708.md#insn-00536730)

~~~diff
- 005344ec ["COPY", "register:4048:8", ["const:c68000:8"]]
+ 0053671c ["COPY", "register:4048:8", ["const:c6b000:8"]]
- 005344ec bytes a9390090
+ 0053671c bytes a93900b0
- 005344f0 ["COPY", "tmp:0:8", ["const:1e8:8"]]
- 005344f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005344f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005344f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00536720 ["COPY", "tmp:0:8", ["const:b08:8"]]
+ 00536720 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00536720 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00536720 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005344f0 bytes 29a10791
+ 00536720 bytes 29212c91
- 00534500 ["INT_ADD", "register:40f0:8", ["const:534500:8", "const:4:8"]]
- 00534500 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00536730 ["INT_ADD", "register:40f0:8", ["const:536730:8", "const:4:8"]]
+ 00536730 ["CALL", null, ["callee:00c5cb00:8"]]
- 00534500 bytes 38931c94
+ 00536730 bytes f4981c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e29121f0d764358b4491c454b9f90509"></a>

### [`0053453c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053453c.md) → [`0053676c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053676c.md) FUN_0053676c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59af0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d410.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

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
      "definition_site": "005367b4",
      "incomplete_value": true,
      "site": "005367b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1f2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534584",
      "incomplete_value": true,
      "site": "00534584",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:49d:8"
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
      "definition_site": "005367e0",
      "incomplete_value": true,
      "site": "005367ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005345b0",
      "incomplete_value": true,
      "site": "005345bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b8:8"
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
      "definition_site": "005367dc",
      "incomplete_value": false,
      "site": "005367ec",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "005345ac",
      "incomplete_value": false,
      "site": "005345bc",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "005367a0",
      "READ",
      [
        "storage",
        "002b749d",
        null,
        "string"
      ]
    ],
    [
      "005367dc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005367e0",
      "READ",
      [
        "storage",
        "00c9c0b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005367a0",
      "READ",
      [
        "storage",
        "002b81f2",
        null,
        "string"
      ]
    ],
    [
      "005367dc",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005367e0",
      "READ",
      [
        "storage",
        "00c9fdd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005345bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053453c.md#insn-005345bc) · [`00534560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053453c.md#insn-00534560) · [`00534564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053453c.md#insn-00534564)
- 新版 [`005367ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053676c.md#insn-005367ec) · [`00536790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053676c.md#insn-00536790) · [`00536794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053676c.md#insn-00536794)

~~~diff
- 005345bc ["INT_ADD", "register:40f0:8", ["const:5345bc:8", "const:4:8"]]
- 005345bc ["CALL", null, ["callee:00c5cb60:8"]]
+ 005367ec ["INT_ADD", "register:40f0:8", ["const:5367ec:8", "const:4:8"]]
+ 005367ec ["CALL", null, ["callee:00c5cb60:8"]]
- 005345bc bytes 21931c94
+ 005367ec bytes dd981c94
- 00534560 ["INT_ADD", "register:40f0:8", ["const:534560:8", "const:4:8"]]
- 00534560 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00536790 ["INT_ADD", "register:40f0:8", ["const:536790:8", "const:4:8"]]
+ 00536790 ["CALL", null, ["callee:00c5cb40:8"]]
- 00534560 bytes 30931c94
+ 00536790 bytes ec981c94
- 00534564 ["COPY", "register:4048:8", ["const:2b7000:8"]]
+ 00536794 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 00534564 bytes 09ecfff0
+ 00536794 bytes 09ecffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a20dce9ad2728249609c9655f6e4c9e"></a>

### [`00534604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534604.md) → [`00536834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536834.md) FUN_00536834

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 77.14% / 新版 77.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00536864",
      "incomplete_value": true,
      "site": "00536878",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:a82:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534634",
      "incomplete_value": true,
      "site": "00534648",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:dc0:8"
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
      "definition_site": "00536868",
      "incomplete_value": true,
      "site": "0053687c",
      "value": [
        "LOAD",
        "16",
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
                "const:9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534638",
      "incomplete_value": true,
      "site": "0053464c",
      "value": [
        "LOAD",
        "16",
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
                "const:9:8"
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
      "definition_site": "00536888",
      "incomplete_value": true,
      "site": "00536888",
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
      "definition_site": "00534658",
      "incomplete_value": true,
      "site": "00534658",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00536864",
      "READ",
      [
        "storage",
        "002b1dc0",
        null,
        "string"
      ]
    ],
    [
      "00536868",
      "READ",
      [
        "storage",
        "002b1dc9",
        null,
        "string"
      ]
    ],
    [
      "00536870",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536864",
      "READ",
      [
        "storage",
        "002b2a82",
        null,
        "string"
      ]
    ],
    [
      "00536868",
      "READ",
      [
        "storage",
        "002b2a8b",
        null,
        "string"
      ]
    ],
    [
      "00536870",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053468c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534604.md#insn-0053468c) · [`00534618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534604.md#insn-00534618) · [`00534624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534604.md#insn-00534624)
- 新版 [`005368bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536834.md#insn-005368bc) · [`00536848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536834.md#insn-00536848) · [`00536854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536834.md#insn-00536854)

~~~diff
- 0053468c ["INT_ADD", "register:40f0:8", ["const:53468c:8", "const:4:8"]]
- 0053468c ["CALL", null, ["callee:00c5cb60:8"]]
+ 005368bc ["INT_ADD", "register:40f0:8", ["const:5368bc:8", "const:4:8"]]
+ 005368bc ["CALL", null, ["callee:00c5cb60:8"]]
- 0053468c bytes ed921c94
+ 005368bc bytes a9981c94
- 00534618 ["INT_ADD", "register:40f0:8", ["const:534618:8", "const:4:8"]]
- 00534618 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00536848 ["INT_ADD", "register:40f0:8", ["const:536848:8", "const:4:8"]]
+ 00536848 ["CALL", null, ["callee:00c5cb40:8"]]
- 00534618 bytes 02931c94
+ 00536848 bytes be981c94
- 00534624 ["INT_ADD", "register:40f0:8", ["const:534624:8", "const:4:8"]]
- 00534624 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00536854 ["INT_ADD", "register:40f0:8", ["const:536854:8", "const:4:8"]]
+ 00536854 ["CALL", null, ["callee:00c5cae0:8"]]
- 00534624 bytes e7921c94
+ 00536854 bytes a3981c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a1c6376d9a4d3d7913184a5bdfdb192"></a>

### [`005346d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005346d0.md) → [`00536900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536900.md) FUN_00536900

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 77.14% / 新版 77.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00536930",
      "incomplete_value": true,
      "site": "00536944",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:453:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534700",
      "incomplete_value": true,
      "site": "00534714",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:788:8"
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
      "definition_site": "00536934",
      "incomplete_value": true,
      "site": "00536948",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "00534704",
      "incomplete_value": true,
      "site": "00534718",
      "value": [
        "LOAD",
        "16",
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
    "kind": "store_value",
    "new": {
      "definition_site": "00536954",
      "incomplete_value": true,
      "site": "00536954",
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
      "definition_site": "00534724",
      "incomplete_value": true,
      "site": "00534724",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00536930",
      "READ",
      [
        "storage",
        "002a6788",
        null,
        "string"
      ]
    ],
    [
      "00536934",
      "READ",
      [
        "storage",
        "002a6796",
        null,
        "string"
      ]
    ],
    [
      "0053693c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536930",
      "READ",
      [
        "storage",
        "002a7453",
        null,
        "string"
      ]
    ],
    [
      "00536934",
      "READ",
      [
        "storage",
        "002a7461",
        null,
        "string"
      ]
    ],
    [
      "0053693c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005346d0.md#insn-00534758) · [`005346e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005346d0.md#insn-005346e4) · [`005346f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005346d0.md#insn-005346f0)
- 新版 [`00536988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536900.md#insn-00536988) · [`00536914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536900.md#insn-00536914) · [`00536920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536900.md#insn-00536920)

~~~diff
- 00534758 ["INT_ADD", "register:40f0:8", ["const:534758:8", "const:4:8"]]
- 00534758 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00536988 ["INT_ADD", "register:40f0:8", ["const:536988:8", "const:4:8"]]
+ 00536988 ["CALL", null, ["callee:00c5cb60:8"]]
- 00534758 bytes ba921c94
+ 00536988 bytes 76981c94
- 005346e4 ["INT_ADD", "register:40f0:8", ["const:5346e4:8", "const:4:8"]]
- 005346e4 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00536914 ["INT_ADD", "register:40f0:8", ["const:536914:8", "const:4:8"]]
+ 00536914 ["CALL", null, ["callee:00c5cb40:8"]]
- 005346e4 bytes cf921c94
+ 00536914 bytes 8b981c94
- 005346f0 ["INT_ADD", "register:40f0:8", ["const:5346f0:8", "const:4:8"]]
- 005346f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00536920 ["INT_ADD", "register:40f0:8", ["const:536920:8", "const:4:8"]]
+ 00536920 ["CALL", null, ["callee:00c5cae0:8"]]
- 005346f0 bytes b4921c94
+ 00536920 bytes 70981c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e01959f81be2ca072e850b8fd9d9ece2"></a>

### [`0053479c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053479c.md) → [`005369cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005369cc.md) FUN_005369cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005369dc",
      "incomplete_value": false,
      "site": "005369dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005347ac",
      "incomplete_value": false,
      "site": "005347ac",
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
            "const:248:8"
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
      "005369dc",
      "DATA",
      [
        "storage",
        "00c68248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005369dc",
      "DATA",
      [
        "storage",
        "00c6bb68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005347a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053479c.md#insn-005347a4) · [`005347a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053479c.md#insn-005347a8)
- 新版 [`005369d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005369cc.md#insn-005369d4) · [`005369d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005369cc.md#insn-005369d8)

~~~diff
- 005347a4 ["COPY", "register:4048:8", ["const:c68000:8"]]
+ 005369d4 ["COPY", "register:4048:8", ["const:c6b000:8"]]
- 005347a4 bytes a9390090
+ 005369d4 bytes a93900b0
- 005347a8 ["COPY", "tmp:0:8", ["const:248:8"]]
- 005347a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005347a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005347a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005369d8 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 005369d8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005369d8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005369d8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005347a8 bytes 29210991
+ 005369d8 bytes 29a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-569356ecec426a31859e31cc3e52304b"></a>

### [`005347c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347c8.md) → [`005369f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005369f8.md) FUN_005369f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00536a08",
      "incomplete_value": false,
      "site": "00536a08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005347d8",
      "incomplete_value": false,
      "site": "005347d8",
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
            "const:278:8"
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
      "00536a08",
      "DATA",
      [
        "storage",
        "00c68278",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00536a08",
      "DATA",
      [
        "storage",
        "00c6bb98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005347d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347c8.md#insn-005347d0) · [`005347d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347c8.md#insn-005347d4)
- 新版 [`00536a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005369f8.md#insn-00536a00) · [`00536a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005369f8.md#insn-00536a04)

~~~diff
- 005347d0 ["COPY", "register:4048:8", ["const:c68000:8"]]
+ 00536a00 ["COPY", "register:4048:8", ["const:c6b000:8"]]
- 005347d0 bytes a9390090
+ 00536a00 bytes a93900b0
- 005347d4 ["COPY", "tmp:0:8", ["const:278:8"]]
- 005347d4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005347d4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005347d4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00536a04 ["COPY", "tmp:0:8", ["const:b98:8"]]
+ 00536a04 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00536a04 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00536a04 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005347d4 bytes 29e10991
+ 00536a04 bytes 29612e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4de0934653e7fd04ca7161e83a24cc05"></a>

### [`005347f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347f4.md) → [`00536a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536a24.md) FUN_00536a24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.93% / 新版 82.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00536a48",
      "incomplete_value": true,
      "site": "00536a54",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534818",
      "incomplete_value": true,
      "site": "00534824",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00536a74",
      "incomplete_value": true,
      "site": "00536a74",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534844",
      "incomplete_value": true,
      "site": "00534844",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00536aa0",
      "incomplete_value": true,
      "site": "00536aa0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00534870",
      "incomplete_value": true,
      "site": "00534870",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00536a3c",
      "READ",
      [
        "storage",
        "00c9c308",
        null,
        "pointer"
      ]
    ],
    [
      "00536a54",
      "DATA",
      [
        "storage",
        "00c683d8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00536a64",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536a3c",
      "READ",
      [
        "storage",
        "00ca0028",
        null,
        "pointer"
      ]
    ],
    [
      "00536a54",
      "DATA",
      [
        "storage",
        "00c6bcf8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00536a64",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347f4.md#insn-00534844) · [`00534870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347f4.md#insn-00534870) · [`00534804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005347f4.md#insn-00534804)
- 新版 [`00536a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536a24.md#insn-00536a74) · [`00536aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536a24.md#insn-00536aa0) · [`00536a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536a24.md#insn-00536a34)

~~~diff
- 00534844 ["COPY", "register:0:8", ["register:4048:8"]]
- 00534844 ["INT_ADD", "register:40f0:8", ["const:534844:8", "const:4:8"]]
- 00534844 ["CALLIND", null, ["register:0:8"]]
+ 00536a74 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00536a74 ["INT_ADD", "register:40f0:8", ["const:536a74:8", "const:4:8"]]
+ 00536a74 ["CALLIND", null, ["register:0:8"]]
- 00534844 bytes 20013fd6
+ 00536a74 bytes 20013fd6
- 00534870 ["COPY", "register:0:8", ["register:4048:8"]]
- 00534870 ["INT_ADD", "register:40f0:8", ["const:534870:8", "const:4:8"]]
- 00534870 ["CALLIND", null, ["register:0:8"]]
+ 00536aa0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00536aa0 ["INT_ADD", "register:40f0:8", ["const:536aa0:8", "const:4:8"]]
+ 00536aa0 ["CALLIND", null, ["register:0:8"]]
- 00534870 bytes 20013fd6
+ 00536aa0 bytes 20013fd6
- 00534804 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00536a34 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00534804 bytes 483b0090
+ 00536a34 bytes 483b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31cf91286bc4813ae05bb333614b298c"></a>

### [`005348a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005348a0.md) → [`00536ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536ad0.md) FUN_00536ad0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.05% / 新版 82.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00536af4",
      "incomplete_value": true,
      "site": "00536b00",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005348c4",
      "incomplete_value": true,
      "site": "005348d0",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00536b20",
      "incomplete_value": true,
      "site": "00536b20",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005348f0",
      "incomplete_value": true,
      "site": "005348f0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00536b4c",
      "incomplete_value": true,
      "site": "00536b4c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053491c",
      "incomplete_value": true,
      "site": "0053491c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00536ae8",
      "READ",
      [
        "storage",
        "00c9c308",
        null,
        "pointer"
      ]
    ],
    [
      "00536b00",
      "DATA",
      [
        "storage",
        "00c683d8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00536b10",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536ae8",
      "READ",
      [
        "storage",
        "00ca0028",
        null,
        "pointer"
      ]
    ],
    [
      "00536b00",
      "DATA",
      [
        "storage",
        "00c6bcf8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00536b10",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005348f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005348a0.md#insn-005348f0) · [`0053491c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005348a0.md#insn-0053491c) · [`005348b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005348a0.md#insn-005348b0)
- 新版 [`00536b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536ad0.md#insn-00536b20) · [`00536b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536ad0.md#insn-00536b4c) · [`00536ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536ad0.md#insn-00536ae0)

~~~diff
- 005348f0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005348f0 ["INT_ADD", "register:40f0:8", ["const:5348f0:8", "const:4:8"]]
- 005348f0 ["CALLIND", null, ["register:0:8"]]
+ 00536b20 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00536b20 ["INT_ADD", "register:40f0:8", ["const:536b20:8", "const:4:8"]]
+ 00536b20 ["CALLIND", null, ["register:0:8"]]
- 005348f0 bytes 20013fd6
+ 00536b20 bytes 20013fd6
- 0053491c ["COPY", "register:0:8", ["register:4048:8"]]
- 0053491c ["INT_ADD", "register:40f0:8", ["const:53491c:8", "const:4:8"]]
- 0053491c ["CALLIND", null, ["register:0:8"]]
+ 00536b4c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00536b4c ["INT_ADD", "register:40f0:8", ["const:536b4c:8", "const:4:8"]]
+ 00536b4c ["CALLIND", null, ["register:0:8"]]
- 0053491c bytes 20013fd6
+ 00536b4c bytes 20013fd6
- 005348b0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00536ae0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005348b0 bytes 483b0090
+ 00536ae0 bytes 483b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ca0751683d2295868b4366fe2843faa"></a>

### [`00534968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534968.md) → [`00536b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536b98.md) FUN_00536b98

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00540444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542674.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00536bac",
      "incomplete_value": true,
      "site": "00536bb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053497c",
      "incomplete_value": true,
      "site": "00534980",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:318:8"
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
      "00536bac",
      "READ",
      [
        "storage",
        "00c9c318",
        null,
        "pointer"
      ]
    ],
    [
      "00536bac",
      "PARAM",
      [
        "storage",
        "00c68658",
        "_ZTTN5Botan14RSA_PrivateKeyE",
        "pointer __((offset(0x80)))"
      ]
    ]
  ],
  "added": [
    [
      "00536bac",
      "READ",
      [
        "storage",
        "00ca0038",
        null,
        "pointer"
      ]
    ],
    [
      "00536bac",
      "PARAM",
      [
        "storage",
        "00c6bf78",
        "_ZTTN5Botan14RSA_PrivateKeyE",
        "pointer __((offset(0x80)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534968.md#insn-00534980) · [`00534974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534968.md#insn-00534974) · [`0053497c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534968.md#insn-0053497c)
- 新版 [`00536bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536b98.md#insn-00536bb0) · [`00536ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536b98.md#insn-00536ba4) · [`00536bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536b98.md#insn-00536bac)

~~~diff
- 00534980 ["INT_ADD", "register:40f0:8", ["const:534980:8", "const:4:8"]]
- 00534980 ["CALL", null, ["callee:00542674:8"]]
+ 00536bb0 ["INT_ADD", "register:40f0:8", ["const:536bb0:8", "const:4:8"]]
+ 00536bb0 ["CALL", null, ["callee:00542674:8"]]
- 00534980 bytes b12e0094
+ 00536bb0 bytes b12e0094
- 00534974 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00536ba4 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00534974 bytes 413b0090
+ 00536ba4 bytes 413b00d0
- 0053497c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:318:8"]]
- 0053497c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00536bac ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:38:8"]]
+ 00536bac ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 0053497c bytes 218c41f9
+ 00536bac bytes 211c40f9
~~~


<a id="compare-127fee0cc816237673f184f8ff11c0a9"></a>

### [`005349a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349a4.md) → [`00536bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536bd4.md) FUN_00536bd4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00540444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542674.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00536be8",
      "incomplete_value": true,
      "site": "00536bf0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005349b8",
      "incomplete_value": true,
      "site": "005349c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:318:8"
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
      "00536be8",
      "READ",
      [
        "storage",
        "00c9c318",
        null,
        "pointer"
      ]
    ],
    [
      "00536be8",
      "PARAM",
      [
        "storage",
        "00c68658",
        "_ZTTN5Botan14RSA_PrivateKeyE",
        "pointer __((offset(0x80)))"
      ]
    ]
  ],
  "added": [
    [
      "00536be8",
      "READ",
      [
        "storage",
        "00ca0038",
        null,
        "pointer"
      ]
    ],
    [
      "00536be8",
      "PARAM",
      [
        "storage",
        "00c6bf78",
        "_ZTTN5Botan14RSA_PrivateKeyE",
        "pointer __((offset(0x80)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005349c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349a4.md#insn-005349c0) · [`005349b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349a4.md#insn-005349b0) · [`005349b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349a4.md#insn-005349b8)
- 新版 [`00536bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536bd4.md#insn-00536bf0) · [`00536be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536bd4.md#insn-00536be0) · [`00536be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536bd4.md#insn-00536be8)

~~~diff
- 005349c0 ["INT_ADD", "register:40f0:8", ["const:5349c0:8", "const:4:8"]]
- 005349c0 ["CALL", null, ["callee:00542674:8"]]
+ 00536bf0 ["INT_ADD", "register:40f0:8", ["const:536bf0:8", "const:4:8"]]
+ 00536bf0 ["CALL", null, ["callee:00542674:8"]]
- 005349c0 bytes a12e0094
+ 00536bf0 bytes a12e0094
- 005349b0 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00536be0 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 005349b0 bytes 413b0090
+ 00536be0 bytes 413b00d0
- 005349b8 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:318:8"]]
- 005349b8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00536be8 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:38:8"]]
+ 00536be8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 005349b8 bytes 218c41f9
+ 00536be8 bytes 211c40f9
~~~


<a id="compare-053bd6de21b541fdad2c018acc2f0bc0"></a>

### [`00534b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b7c.md) → [`00536dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536dac.md) FUN_00536dac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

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
      "definition_site": "00536dc8",
      "incomplete_value": true,
      "site": "00536dcc",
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
      "definition_site": "00534b98",
      "incomplete_value": true,
      "site": "00534b9c",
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
    "kind": "store_value",
    "new": {
      "definition_site": "00536e08",
      "incomplete_value": true,
      "site": "00536e0c",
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
      "definition_site": "00534bd8",
      "incomplete_value": true,
      "site": "00534bdc",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00536dc0",
      "READ",
      [
        "storage",
        "00c9c410",
        null,
        "pointer"
      ]
    ],
    [
      "00536dcc",
      "DATA",
      [
        "storage",
        "00c68db8",
        null,
        "undefined1[72]"
      ]
    ],
    [
      "00536e00",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00536dc0",
      "READ",
      [
        "storage",
        "00ca0130",
        null,
        "pointer"
      ]
    ],
    [
      "00536dcc",
      "DATA",
      [
        "storage",
        "00c6c6d8",
        null,
        "undefined1[72]"
      ]
    ],
    [
      "00536e00",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b7c.md#insn-00534b88) · [`00534b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b7c.md#insn-00534b90) · [`00534bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b7c.md#insn-00534bac)
- 新版 [`00536db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536dac.md#insn-00536db8) · [`00536dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536dac.md#insn-00536dc0) · [`00536ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536dac.md#insn-00536ddc)

~~~diff
- 00534b88 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00536db8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00534b88 bytes 483b0090
+ 00536db8 bytes 483b00d0
- 00534b90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 00534b90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00536dc0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:130:8"]]
+ 00536dc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00534b90 bytes 080942f9
+ 00536dc0 bytes 089940f9
- 00534bac ["INT_ADD", "register:40f0:8", ["const:534bac:8", "const:4:8"]]
- 00534bac ["CALL", null, ["callee:00c58950:8"]]
+ 00536ddc ["INT_ADD", "register:40f0:8", ["const:536ddc:8", "const:4:8"]]
+ 00536ddc ["CALL", null, ["callee:00c58950:8"]]
- 00534bac bytes 1d811c94
+ 00536ddc bytes dd861c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-273b1ad7e9e21fad59d55d3a9d7d23b1"></a>

### [`00534c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534c2c.md) → [`00536e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536e5c.md) FUN_00536e5c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00536e78",
      "incomplete_value": true,
      "site": "00536e7c",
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
      "definition_site": "00534c48",
      "incomplete_value": true,
      "site": "00534c4c",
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
      "00536e70",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "00536e7c",
      "DATA",
      [
        "storage",
        "00c6ad50",
        null,
        "undefined1[72]"
      ]
    ]
  ],
  "added": [
    [
      "00536e70",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "00536e7c",
      "DATA",
      [
        "storage",
        "00c6e670",
        null,
        "undefined1[72]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00534c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534c2c.md#insn-00534c38) · [`00534c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534c2c.md#insn-00534c40) · [`00534c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534c2c.md#insn-00534c58)
- 新版 [`00536e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536e5c.md#insn-00536e68) · [`00536e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536e5c.md#insn-00536e70) · [`00536e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536e5c.md#insn-00536e88)

~~~diff
- 00534c38 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00536e68 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00534c38 bytes 483b0090
+ 00536e68 bytes 483b00d0
- 00534c40 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 00534c40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00536e70 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 00536e70 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00534c40 bytes 084542f9
+ 00536e70 bytes 08d540f9
- 00534c58 ["INT_ADD", "register:40f0:8", ["const:534c58:8", "const:4:8"]]
- 00534c58 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00536e88 ["INT_ADD", "register:40f0:8", ["const:536e88:8", "const:4:8"]]
+ 00536e88 ["CALL", null, ["callee:00c5cb00:8"]]
- 00534c58 bytes 62911c94
+ 00536e88 bytes 1e971c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b66f1e49250f0ff8529ac0f91850a40d"></a>

### [`005350f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005350f8.md) → [`00537328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537328.md) FUN_00537328

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537344",
      "incomplete_value": true,
      "site": "00537348",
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
      "definition_site": "00535114",
      "incomplete_value": true,
      "site": "00535118",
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
      "0053733c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537348",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "0053733c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537348",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005350f8.md#insn-00535104) · [`0053510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005350f8.md#insn-0053510c) · [`00535124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005350f8.md#insn-00535124)
- 新版 [`00537334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537328.md#insn-00537334) · [`0053733c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537328.md#insn-0053733c) · [`00537354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537328.md#insn-00537354)

~~~diff
- 00535104 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537334 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535104 bytes 283b00f0
+ 00537334 bytes 483b0090
- 0053510c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0053510c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0053733c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 0053733c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053510c bytes 088140f9
+ 0053733c bytes 081147f9
- 00535124 ["INT_ADD", "register:40f0:8", ["const:535124:8", "const:4:8"]]
- 00535124 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537354 ["INT_ADD", "register:40f0:8", ["const:537354:8", "const:4:8"]]
+ 00537354 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535124 bytes 2f901c94
+ 00537354 bytes eb951c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3e00fff9b46bcc9123c89898e3750bd"></a>

### [`00535158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535158.md) → [`00537388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537388.md) FUN_00537388

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "005373a4",
      "incomplete_value": true,
      "site": "005373a8",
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
      "definition_site": "00535174",
      "incomplete_value": true,
      "site": "00535178",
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
      "0053739c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "005373a8",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "0053739c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "005373a8",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535158.md#insn-00535164) · [`0053516c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535158.md#insn-0053516c) · [`00535184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535158.md#insn-00535184)
- 新版 [`00537394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537388.md#insn-00537394) · [`0053739c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537388.md#insn-0053739c) · [`005373b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537388.md#insn-005373b4)

~~~diff
- 00535164 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537394 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535164 bytes 283b00f0
+ 00537394 bytes 483b0090
- 0053516c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0053516c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0053739c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 0053739c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053516c bytes 088140f9
+ 0053739c bytes 081147f9
- 00535184 ["INT_ADD", "register:40f0:8", ["const:535184:8", "const:4:8"]]
- 00535184 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005373b4 ["INT_ADD", "register:40f0:8", ["const:5373b4:8", "const:4:8"]]
+ 005373b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535184 bytes 17901c94
+ 005373b4 bytes d3951c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d310db04d1cbe827e920cab0c5bc477"></a>

### [`00535228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535228.md) → [`00537458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537458.md) FUN_00537458

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00537474",
      "incomplete_value": true,
      "site": "00537478",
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
      "definition_site": "00535244",
      "incomplete_value": true,
      "site": "00535248",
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
    "kind": "call_target",
    "new": {
      "definition_site": "005374ac",
      "incomplete_value": true,
      "site": "005374ac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0053527c",
      "incomplete_value": true,
      "site": "0053527c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "0053746c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "00537478",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0053749c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0053746c",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "00537478",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0053749c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535228.md#insn-0053527c) · [`00535234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535228.md#insn-00535234) · [`0053523c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535228.md#insn-0053523c)
- 新版 [`005374ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537458.md#insn-005374ac) · [`00537464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537458.md#insn-00537464) · [`0053746c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537458.md#insn-0053746c)

~~~diff
- 0053527c ["COPY", "register:0:8", ["register:4048:8"]]
- 0053527c ["INT_ADD", "register:40f0:8", ["const:53527c:8", "const:4:8"]]
- 0053527c ["CALLIND", null, ["register:0:8"]]
+ 005374ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 005374ac ["INT_ADD", "register:40f0:8", ["const:5374ac:8", "const:4:8"]]
+ 005374ac ["CALLIND", null, ["register:0:8"]]
- 0053527c bytes 20013fd6
+ 005374ac bytes 20013fd6
- 00535234 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537464 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535234 bytes 283b00f0
+ 00537464 bytes 483b0090
- 0053523c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 0053523c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0053746c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 0053746c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053523c bytes 08d140f9
+ 0053746c bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-370ad52e744be59ae269795a380541a3"></a>

### [`005352a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005352a0.md) → [`005374d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005374d0.md) FUN_005374d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005374ec",
      "incomplete_value": true,
      "site": "005374f0",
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
      "definition_site": "005352bc",
      "incomplete_value": true,
      "site": "005352c0",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00537524",
      "incomplete_value": true,
      "site": "00537524",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005352f4",
      "incomplete_value": true,
      "site": "005352f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "005374e4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "005374f0",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00537514",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005374e4",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "005374f0",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00537514",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005352f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005352a0.md#insn-005352f4) · [`005352ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005352a0.md#insn-005352ac) · [`005352b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005352a0.md#insn-005352b4)
- 新版 [`00537524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005374d0.md#insn-00537524) · [`005374dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005374d0.md#insn-005374dc) · [`005374e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005374d0.md#insn-005374e4)

~~~diff
- 005352f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005352f4 ["INT_ADD", "register:40f0:8", ["const:5352f4:8", "const:4:8"]]
- 005352f4 ["CALLIND", null, ["register:0:8"]]
+ 00537524 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00537524 ["INT_ADD", "register:40f0:8", ["const:537524:8", "const:4:8"]]
+ 00537524 ["CALLIND", null, ["register:0:8"]]
- 005352f4 bytes 20013fd6
+ 00537524 bytes 20013fd6
- 005352ac ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005374dc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005352ac bytes 283b00f0
+ 005374dc bytes 483b0090
- 005352b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 005352b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005374e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 005374e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005352b4 bytes 08d140f9
+ 005374e4 bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1102918bc385a3c6c00dd14159b11d98"></a>

### [`00535314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535314.md) → [`00537544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537544.md) FUN_00537544

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "00537554",
      "incomplete_value": true,
      "site": "00537554",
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
                "const:ca0000:8"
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
      "definition_site": "00535324",
      "incomplete_value": true,
      "site": "00535324",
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
      "00537548",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "00537554",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00537548",
      "READ",
      [
        "storage",
        "00ca0000",
        null,
        "pointer"
      ]
    ],
    [
      "00537554",
      "DATA",
      [
        "storage",
        "00c6b9a8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535314.md#insn-00535314) · [`00535318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535314.md#insn-00535318) · [`00535348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535314.md#insn-00535348)
- 新版 [`00537544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537544.md#insn-00537544) · [`00537548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537544.md#insn-00537548) · [`00537578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537544.md#insn-00537578)

~~~diff
- 00535314 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00537544 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00535314 bytes 293b00f0
+ 00537544 bytes 493b00b0
- 00535318 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:2e0:8"]]
- 00535318 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537548 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00537548 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00535318 bytes 297141f9
+ 00537548 bytes 290140f9
- 00535348 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535348 ["INT_ADD", "register:40f0:8", ["const:535348:8", "const:4:8"]]
- 00535348 ["CALLIND", null, ["register:0:8"]]
+ 00537578 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00537578 ["INT_ADD", "register:40f0:8", ["const:537578:8", "const:4:8"]]
+ 00537578 ["CALLIND", null, ["register:0:8"]]
- 00535348 bytes 20013fd6
+ 00537578 bytes 20013fd6
~~~


<a id="compare-c61370c0a9526104bc6be1ba1703bb58"></a>

### [`0053535c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/0053535c.md) → [`0053758c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/0053758c.md) FUN_0053758c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "0053759c",
      "incomplete_value": true,
      "site": "0053759c",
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
                "const:ca0000:8"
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
      "definition_site": "0053536c",
      "incomplete_value": true,
      "site": "0053536c",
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
      "00537590",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "0053759c",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00537590",
      "READ",
      [
        "storage",
        "00ca0000",
        null,
        "pointer"
      ]
    ],
    [
      "0053759c",
      "DATA",
      [
        "storage",
        "00c6b9a8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053535c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/0053535c.md#insn-0053535c) · [`00535360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/0053535c.md#insn-00535360) · [`00535390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/0053535c.md#insn-00535390)
- 新版 [`0053758c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/0053758c.md#insn-0053758c) · [`00537590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/0053758c.md#insn-00537590) · [`005375c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/0053758c.md#insn-005375c0)

~~~diff
- 0053535c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0053758c ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 0053535c bytes 293b00f0
+ 0053758c bytes 493b00b0
- 00535360 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:2e0:8"]]
- 00535360 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537590 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00537590 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00535360 bytes 297141f9
+ 00537590 bytes 290140f9
- 00535390 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535390 ["INT_ADD", "register:40f0:8", ["const:535390:8", "const:4:8"]]
- 00535390 ["CALLIND", null, ["register:0:8"]]
+ 005375c0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005375c0 ["INT_ADD", "register:40f0:8", ["const:5375c0:8", "const:4:8"]]
+ 005375c0 ["CALLIND", null, ["register:0:8"]]
- 00535390 bytes 20013fd6
+ 005375c0 bytes 20013fd6
~~~


<a id="compare-20423e5113d6d05c6eeaea8a8f94b12e"></a>

### [`005353a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353a4.md) → [`005375d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005375d4.md) FUN_005375d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.73% / 新版 72.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005375e8",
      "incomplete_value": true,
      "site": "005375e8",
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
                "const:ca0000:8"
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
      "definition_site": "005353b8",
      "incomplete_value": true,
      "site": "005353b8",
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
      "005375dc",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "005375e8",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "005375dc",
      "READ",
      [
        "storage",
        "00ca0000",
        null,
        "pointer"
      ]
    ],
    [
      "005375e8",
      "DATA",
      [
        "storage",
        "00c6b9a8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005353a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353a4.md#insn-005353a4) · [`005353ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353a4.md#insn-005353ac)
- 新版 [`005375d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005375d4.md#insn-005375d4) · [`005375dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005375d4.md#insn-005375dc)

~~~diff
- 005353a4 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 005375d4 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 005353a4 bytes 293b00f0
+ 005375d4 bytes 493b00b0
- 005353ac ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:2e0:8"]]
- 005353ac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 005375dc ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 005375dc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 005353ac bytes 297141f9
+ 005375dc bytes 290140f9
~~~


<a id="compare-245d7b03617b3bb6dd958c6961de242f"></a>

### [`005353d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353d0.md) → [`00537600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537600.md) FUN_00537600

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "00537610",
      "incomplete_value": true,
      "site": "00537610",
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
                "const:ca0000:8"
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
      "definition_site": "005353e0",
      "incomplete_value": true,
      "site": "005353e0",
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
      "00537604",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "00537610",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00537604",
      "READ",
      [
        "storage",
        "00ca0000",
        null,
        "pointer"
      ]
    ],
    [
      "00537610",
      "DATA",
      [
        "storage",
        "00c6b9a8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005353d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353d0.md#insn-005353d0) · [`005353d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353d0.md#insn-005353d4) · [`00535404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005353d0.md#insn-00535404)
- 新版 [`00537600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537600.md#insn-00537600) · [`00537604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537600.md#insn-00537604) · [`00537634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537600.md#insn-00537634)

~~~diff
- 005353d0 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00537600 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 005353d0 bytes 293b00f0
+ 00537600 bytes 493b00b0
- 005353d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:2e0:8"]]
- 005353d4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537604 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00537604 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 005353d4 bytes 297141f9
+ 00537604 bytes 290140f9
- 00535404 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535404 ["INT_ADD", "register:40f0:8", ["const:535404:8", "const:4:8"]]
- 00535404 ["CALLIND", null, ["register:0:8"]]
+ 00537634 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00537634 ["INT_ADD", "register:40f0:8", ["const:537634:8", "const:4:8"]]
+ 00537634 ["CALLIND", null, ["register:0:8"]]
- 00535404 bytes 20013fd6
+ 00537634 bytes 20013fd6
~~~


<a id="compare-ff2409fabfbc2e247f1dcc0cf31564d7"></a>

### [`005356c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005356c8.md) → [`005378f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005378f8.md) FUN_005378f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537914",
      "incomplete_value": true,
      "site": "00537918",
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
      "definition_site": "005356e4",
      "incomplete_value": true,
      "site": "005356e8",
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
      "0053790c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537918",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "0053790c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537918",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005356d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005356c8.md#insn-005356d4) · [`005356dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005356c8.md#insn-005356dc) · [`005356f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005356c8.md#insn-005356f4)
- 新版 [`00537904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005378f8.md#insn-00537904) · [`0053790c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005378f8.md#insn-0053790c) · [`00537924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005378f8.md#insn-00537924)

~~~diff
- 005356d4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537904 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005356d4 bytes 283b00f0
+ 00537904 bytes 483b0090
- 005356dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005356dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0053790c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 0053790c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005356dc bytes 088140f9
+ 0053790c bytes 081147f9
- 005356f4 ["INT_ADD", "register:40f0:8", ["const:5356f4:8", "const:4:8"]]
- 005356f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537924 ["INT_ADD", "register:40f0:8", ["const:537924:8", "const:4:8"]]
+ 00537924 ["CALL", null, ["callee:00c5cb00:8"]]
- 005356f4 bytes bb8e1c94
+ 00537924 bytes 77941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c22ab05555b15696a7e34b3e52fd22e"></a>

### [`00535710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535710.md) → [`00537940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537940.md) FUN_00537940

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "0053795c",
      "incomplete_value": true,
      "site": "00537960",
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
      "definition_site": "0053572c",
      "incomplete_value": true,
      "site": "00535730",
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
      "00537954",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537960",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537954",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537960",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053571c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535710.md#insn-0053571c) · [`00535724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535710.md#insn-00535724) · [`0053573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535710.md#insn-0053573c)
- 新版 [`0053794c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537940.md#insn-0053794c) · [`00537954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537940.md#insn-00537954) · [`0053796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537940.md#insn-0053796c)

~~~diff
- 0053571c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0053794c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0053571c bytes 283b00f0
+ 0053794c bytes 483b0090
- 00535724 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535724 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537954 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537954 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535724 bytes 088140f9
+ 00537954 bytes 081147f9
- 0053573c ["INT_ADD", "register:40f0:8", ["const:53573c:8", "const:4:8"]]
- 0053573c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053796c ["INT_ADD", "register:40f0:8", ["const:53796c:8", "const:4:8"]]
+ 0053796c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053573c bytes a98e1c94
+ 0053796c bytes 65941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c6b937824e1274c7060657749f80eed"></a>

### [`00535758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535758.md) → [`00537988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537988.md) FUN_00537988

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "005379a4",
      "incomplete_value": true,
      "site": "005379a8",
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
      "definition_site": "00535774",
      "incomplete_value": true,
      "site": "00535778",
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
      "0053799c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "005379a8",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "0053799c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "005379a8",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535758.md#insn-00535764) · [`0053576c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535758.md#insn-0053576c) · [`00535784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535758.md#insn-00535784)
- 新版 [`00537994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537988.md#insn-00537994) · [`0053799c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537988.md#insn-0053799c) · [`005379b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537988.md#insn-005379b4)

~~~diff
- 00535764 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537994 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535764 bytes 283b00f0
+ 00537994 bytes 483b0090
- 0053576c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0053576c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0053799c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 0053799c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053576c bytes 088140f9
+ 0053799c bytes 081147f9
- 00535784 ["INT_ADD", "register:40f0:8", ["const:535784:8", "const:4:8"]]
- 00535784 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005379b4 ["INT_ADD", "register:40f0:8", ["const:5379b4:8", "const:4:8"]]
+ 005379b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535784 bytes 978e1c94
+ 005379b4 bytes 53941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59672eb5bf9ea391849fe180713422a9"></a>

### [`005357a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357a0.md) → [`005379d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005379d0.md) FUN_005379d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "005379ec",
      "incomplete_value": true,
      "site": "005379f0",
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
      "definition_site": "005357bc",
      "incomplete_value": true,
      "site": "005357c0",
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
      "005379e4",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "005379f0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "005379e4",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "005379f0",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005357ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357a0.md#insn-005357ac) · [`005357b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357a0.md#insn-005357b4) · [`005357cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357a0.md#insn-005357cc)
- 新版 [`005379dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005379d0.md#insn-005379dc) · [`005379e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005379d0.md#insn-005379e4) · [`005379fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005379d0.md#insn-005379fc)

~~~diff
- 005357ac ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005379dc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005357ac bytes 283b00f0
+ 005379dc bytes 483b0090
- 005357b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005357b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005379e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 005379e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005357b4 bytes 088140f9
+ 005379e4 bytes 081147f9
- 005357cc ["INT_ADD", "register:40f0:8", ["const:5357cc:8", "const:4:8"]]
- 005357cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005379fc ["INT_ADD", "register:40f0:8", ["const:5379fc:8", "const:4:8"]]
+ 005379fc ["CALL", null, ["callee:00c5cb00:8"]]
- 005357cc bytes 858e1c94
+ 005379fc bytes 41941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-424351e5de53fd2a31552d87c0527703"></a>

### [`005357e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357e8.md) → [`00537a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a18.md) FUN_00537a18

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537a34",
      "incomplete_value": true,
      "site": "00537a38",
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
      "definition_site": "00535804",
      "incomplete_value": true,
      "site": "00535808",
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
      "00537a2c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537a38",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537a2c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537a38",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005357f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357e8.md#insn-005357f4) · [`005357fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357e8.md#insn-005357fc) · [`00535814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005357e8.md#insn-00535814)
- 新版 [`00537a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a18.md#insn-00537a24) · [`00537a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a18.md#insn-00537a2c) · [`00537a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a18.md#insn-00537a44)

~~~diff
- 005357f4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537a24 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005357f4 bytes 283b00f0
+ 00537a24 bytes 483b0090
- 005357fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005357fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537a2c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537a2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005357fc bytes 088140f9
+ 00537a2c bytes 081147f9
- 00535814 ["INT_ADD", "register:40f0:8", ["const:535814:8", "const:4:8"]]
- 00535814 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537a44 ["INT_ADD", "register:40f0:8", ["const:537a44:8", "const:4:8"]]
+ 00537a44 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535814 bytes 738e1c94
+ 00537a44 bytes 2f941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc5358a5cade9155b8d5471f5565deac"></a>

### [`00535830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535830.md) → [`00537a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a60.md) FUN_00537a60

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537a7c",
      "incomplete_value": true,
      "site": "00537a80",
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
      "definition_site": "0053584c",
      "incomplete_value": true,
      "site": "00535850",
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
      "00537a74",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537a80",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537a74",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537a80",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053583c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535830.md#insn-0053583c) · [`00535844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535830.md#insn-00535844) · [`0053585c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535830.md#insn-0053585c)
- 新版 [`00537a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a60.md#insn-00537a6c) · [`00537a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a60.md#insn-00537a74) · [`00537a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537a60.md#insn-00537a8c)

~~~diff
- 0053583c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537a6c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0053583c bytes 283b00f0
+ 00537a6c bytes 483b0090
- 00535844 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535844 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537a74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537a74 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535844 bytes 088140f9
+ 00537a74 bytes 081147f9
- 0053585c ["INT_ADD", "register:40f0:8", ["const:53585c:8", "const:4:8"]]
- 0053585c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537a8c ["INT_ADD", "register:40f0:8", ["const:537a8c:8", "const:4:8"]]
+ 00537a8c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053585c bytes 618e1c94
+ 00537a8c bytes 1d941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17474714219bdf1625285ff0569c6674"></a>

### [`00535878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535878.md) → [`00537aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537aa8.md) FUN_00537aa8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537ac4",
      "incomplete_value": true,
      "site": "00537ac8",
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
      "definition_site": "00535894",
      "incomplete_value": true,
      "site": "00535898",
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
      "00537abc",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537ac8",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537abc",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537ac8",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535878.md#insn-00535884) · [`0053588c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535878.md#insn-0053588c) · [`005358a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535878.md#insn-005358a4)
- 新版 [`00537ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537aa8.md#insn-00537ab4) · [`00537abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537aa8.md#insn-00537abc) · [`00537ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537aa8.md#insn-00537ad4)

~~~diff
- 00535884 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537ab4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535884 bytes 283b00f0
+ 00537ab4 bytes 483b0090
- 0053588c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0053588c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537abc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537abc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053588c bytes 088140f9
+ 00537abc bytes 081147f9
- 005358a4 ["INT_ADD", "register:40f0:8", ["const:5358a4:8", "const:4:8"]]
- 005358a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537ad4 ["INT_ADD", "register:40f0:8", ["const:537ad4:8", "const:4:8"]]
+ 00537ad4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005358a4 bytes 4f8e1c94
+ 00537ad4 bytes 0b941c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57e3b4f353707ee02532741fdbebd54a"></a>

### [`005358c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005358c0.md) → [`00537af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537af0.md) FUN_00537af0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537b0c",
      "incomplete_value": true,
      "site": "00537b10",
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
      "definition_site": "005358dc",
      "incomplete_value": true,
      "site": "005358e0",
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
      "00537b04",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537b10",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537b04",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537b10",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005358cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005358c0.md#insn-005358cc) · [`005358d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005358c0.md#insn-005358d4) · [`005358ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005358c0.md#insn-005358ec)
- 新版 [`00537afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537af0.md#insn-00537afc) · [`00537b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537af0.md#insn-00537b04) · [`00537b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537af0.md#insn-00537b1c)

~~~diff
- 005358cc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537afc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005358cc bytes 283b00f0
+ 00537afc bytes 483b0090
- 005358d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005358d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537b04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537b04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005358d4 bytes 088140f9
+ 00537b04 bytes 081147f9
- 005358ec ["INT_ADD", "register:40f0:8", ["const:5358ec:8", "const:4:8"]]
- 005358ec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537b1c ["INT_ADD", "register:40f0:8", ["const:537b1c:8", "const:4:8"]]
+ 00537b1c ["CALL", null, ["callee:00c5cb00:8"]]
- 005358ec bytes 3d8e1c94
+ 00537b1c bytes f9931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6037fc5de8591ca59d166f3427ea342d"></a>

### [`00535908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535908.md) → [`00537b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b38.md) FUN_00537b38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537b54",
      "incomplete_value": true,
      "site": "00537b58",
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
      "definition_site": "00535924",
      "incomplete_value": true,
      "site": "00535928",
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
      "00537b4c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537b58",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537b4c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537b58",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535908.md#insn-00535914) · [`0053591c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535908.md#insn-0053591c) · [`00535934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535908.md#insn-00535934)
- 新版 [`00537b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b38.md#insn-00537b44) · [`00537b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b38.md#insn-00537b4c) · [`00537b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b38.md#insn-00537b64)

~~~diff
- 00535914 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537b44 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535914 bytes 283b00f0
+ 00537b44 bytes 483b0090
- 0053591c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 0053591c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537b4c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537b4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0053591c bytes 088140f9
+ 00537b4c bytes 081147f9
- 00535934 ["INT_ADD", "register:40f0:8", ["const:535934:8", "const:4:8"]]
- 00535934 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537b64 ["INT_ADD", "register:40f0:8", ["const:537b64:8", "const:4:8"]]
+ 00537b64 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535934 bytes 2b8e1c94
+ 00537b64 bytes e7931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07659fe2ddca677d94b29e98f8d68254"></a>

### [`00535950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535950.md) → [`00537b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b80.md) FUN_00537b80

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537b9c",
      "incomplete_value": true,
      "site": "00537ba0",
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
      "definition_site": "0053596c",
      "incomplete_value": true,
      "site": "00535970",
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
      "00537b94",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537ba0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537b94",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537ba0",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053595c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535950.md#insn-0053595c) · [`00535964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535950.md#insn-00535964) · [`0053597c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535950.md#insn-0053597c)
- 新版 [`00537b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b80.md#insn-00537b8c) · [`00537b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b80.md#insn-00537b94) · [`00537bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537b80.md#insn-00537bac)

~~~diff
- 0053595c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537b8c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0053595c bytes 283b00f0
+ 00537b8c bytes 483b0090
- 00535964 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535964 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537b94 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537b94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535964 bytes 088140f9
+ 00537b94 bytes 081147f9
- 0053597c ["INT_ADD", "register:40f0:8", ["const:53597c:8", "const:4:8"]]
- 0053597c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537bac ["INT_ADD", "register:40f0:8", ["const:537bac:8", "const:4:8"]]
+ 00537bac ["CALL", null, ["callee:00c5cb00:8"]]
- 0053597c bytes 198e1c94
+ 00537bac bytes d5931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58e4f44143f675a70376c4a6bf1a6804"></a>

### [`00535998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535998.md) → [`00537bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537bc8.md) FUN_00537bc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537be4",
      "incomplete_value": true,
      "site": "00537be8",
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
      "definition_site": "005359b4",
      "incomplete_value": true,
      "site": "005359b8",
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
      "00537bdc",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537be8",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537bdc",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537be8",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005359a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535998.md#insn-005359a4) · [`005359ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535998.md#insn-005359ac) · [`005359c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535998.md#insn-005359c4)
- 新版 [`00537bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537bc8.md#insn-00537bd4) · [`00537bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537bc8.md#insn-00537bdc) · [`00537bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537bc8.md#insn-00537bf4)

~~~diff
- 005359a4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537bd4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005359a4 bytes 283b00f0
+ 00537bd4 bytes 483b0090
- 005359ac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005359ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537bdc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537bdc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005359ac bytes 088140f9
+ 00537bdc bytes 081147f9
- 005359c4 ["INT_ADD", "register:40f0:8", ["const:5359c4:8", "const:4:8"]]
- 005359c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537bf4 ["INT_ADD", "register:40f0:8", ["const:537bf4:8", "const:4:8"]]
+ 00537bf4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005359c4 bytes 078e1c94
+ 00537bf4 bytes c3931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3545e00ef34887331b6350ec53c3604"></a>

### [`005359e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005359e0.md) → [`00537c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c10.md) FUN_00537c10

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537c2c",
      "incomplete_value": true,
      "site": "00537c30",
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
      "definition_site": "005359fc",
      "incomplete_value": true,
      "site": "00535a00",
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
      "00537c24",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537c30",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537c24",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537c30",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005359ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005359e0.md#insn-005359ec) · [`005359f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005359e0.md#insn-005359f4) · [`00535a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005359e0.md#insn-00535a0c)
- 新版 [`00537c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c10.md#insn-00537c1c) · [`00537c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c10.md#insn-00537c24) · [`00537c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c10.md#insn-00537c3c)

~~~diff
- 005359ec ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537c1c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005359ec bytes 283b00f0
+ 00537c1c bytes 483b0090
- 005359f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005359f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537c24 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537c24 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005359f4 bytes 088140f9
+ 00537c24 bytes 081147f9
- 00535a0c ["INT_ADD", "register:40f0:8", ["const:535a0c:8", "const:4:8"]]
- 00535a0c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537c3c ["INT_ADD", "register:40f0:8", ["const:537c3c:8", "const:4:8"]]
+ 00537c3c ["CALL", null, ["callee:00c5cb00:8"]]
- 00535a0c bytes f58d1c94
+ 00537c3c bytes b1931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a636b043b62e3a759793c75f8ad1c025"></a>

### [`00535a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a28.md) → [`00537c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c58.md) FUN_00537c58

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537c74",
      "incomplete_value": true,
      "site": "00537c78",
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
      "definition_site": "00535a44",
      "incomplete_value": true,
      "site": "00535a48",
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
      "00537c6c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537c78",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537c6c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537c78",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a28.md#insn-00535a34) · [`00535a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a28.md#insn-00535a3c) · [`00535a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a28.md#insn-00535a54)
- 新版 [`00537c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c58.md#insn-00537c64) · [`00537c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c58.md#insn-00537c6c) · [`00537c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537c58.md#insn-00537c84)

~~~diff
- 00535a34 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537c64 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535a34 bytes 283b00f0
+ 00537c64 bytes 483b0090
- 00535a3c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535a3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537c6c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537c6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535a3c bytes 088140f9
+ 00537c6c bytes 081147f9
- 00535a54 ["INT_ADD", "register:40f0:8", ["const:535a54:8", "const:4:8"]]
- 00535a54 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537c84 ["INT_ADD", "register:40f0:8", ["const:537c84:8", "const:4:8"]]
+ 00537c84 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535a54 bytes e38d1c94
+ 00537c84 bytes 9f931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0be571af87a02798a9d602a55449091"></a>

### [`00535a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a70.md) → [`00537ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ca0.md) FUN_00537ca0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537cbc",
      "incomplete_value": true,
      "site": "00537cc0",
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
      "definition_site": "00535a8c",
      "incomplete_value": true,
      "site": "00535a90",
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
      "00537cb4",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537cc0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537cb4",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537cc0",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a70.md#insn-00535a7c) · [`00535a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a70.md#insn-00535a84) · [`00535a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535a70.md#insn-00535a9c)
- 新版 [`00537cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ca0.md#insn-00537cac) · [`00537cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ca0.md#insn-00537cb4) · [`00537ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ca0.md#insn-00537ccc)

~~~diff
- 00535a7c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537cac ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535a7c bytes 283b00f0
+ 00537cac bytes 483b0090
- 00535a84 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535a84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537cb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537cb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535a84 bytes 088140f9
+ 00537cb4 bytes 081147f9
- 00535a9c ["INT_ADD", "register:40f0:8", ["const:535a9c:8", "const:4:8"]]
- 00535a9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537ccc ["INT_ADD", "register:40f0:8", ["const:537ccc:8", "const:4:8"]]
+ 00537ccc ["CALL", null, ["callee:00c5cb00:8"]]
- 00535a9c bytes d18d1c94
+ 00537ccc bytes 8d931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1a217daaf88ce152e7f967de0a22eae"></a>

### [`00535ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ab8.md) → [`00537ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ce8.md) FUN_00537ce8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537d04",
      "incomplete_value": true,
      "site": "00537d08",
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
      "definition_site": "00535ad4",
      "incomplete_value": true,
      "site": "00535ad8",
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
      "00537cfc",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537d08",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537cfc",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537d08",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ab8.md#insn-00535ac4) · [`00535acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ab8.md#insn-00535acc) · [`00535ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ab8.md#insn-00535ae4)
- 新版 [`00537cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ce8.md#insn-00537cf4) · [`00537cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ce8.md#insn-00537cfc) · [`00537d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537ce8.md#insn-00537d14)

~~~diff
- 00535ac4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537cf4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535ac4 bytes 283b00f0
+ 00537cf4 bytes 483b0090
- 00535acc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535acc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537cfc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537cfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535acc bytes 088140f9
+ 00537cfc bytes 081147f9
- 00535ae4 ["INT_ADD", "register:40f0:8", ["const:535ae4:8", "const:4:8"]]
- 00535ae4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537d14 ["INT_ADD", "register:40f0:8", ["const:537d14:8", "const:4:8"]]
+ 00537d14 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535ae4 bytes bf8d1c94
+ 00537d14 bytes 7b931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-faa8a6eaf1cc2ca093be26440f219b8f"></a>

### [`00535b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b00.md) → [`00537d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d30.md) FUN_00537d30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537d4c",
      "incomplete_value": true,
      "site": "00537d50",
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
      "definition_site": "00535b1c",
      "incomplete_value": true,
      "site": "00535b20",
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
      "00537d44",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537d50",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537d44",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537d50",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b00.md#insn-00535b0c) · [`00535b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b00.md#insn-00535b14) · [`00535b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b00.md#insn-00535b2c)
- 新版 [`00537d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d30.md#insn-00537d3c) · [`00537d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d30.md#insn-00537d44) · [`00537d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d30.md#insn-00537d5c)

~~~diff
- 00535b0c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537d3c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535b0c bytes 283b00f0
+ 00537d3c bytes 483b0090
- 00535b14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535b14 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537d44 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537d44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535b14 bytes 088140f9
+ 00537d44 bytes 081147f9
- 00535b2c ["INT_ADD", "register:40f0:8", ["const:535b2c:8", "const:4:8"]]
- 00535b2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537d5c ["INT_ADD", "register:40f0:8", ["const:537d5c:8", "const:4:8"]]
+ 00537d5c ["CALL", null, ["callee:00c5cb00:8"]]
- 00535b2c bytes ad8d1c94
+ 00537d5c bytes 69931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3109cebfb744ced8f9291087219426bb"></a>

### [`00535b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b48.md) → [`00537d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d78.md) FUN_00537d78

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537d94",
      "incomplete_value": true,
      "site": "00537d98",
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
      "definition_site": "00535b64",
      "incomplete_value": true,
      "site": "00535b68",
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
      "00537d8c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537d98",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537d8c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537d98",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b48.md#insn-00535b54) · [`00535b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b48.md#insn-00535b5c) · [`00535b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b48.md#insn-00535b74)
- 新版 [`00537d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d78.md#insn-00537d84) · [`00537d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d78.md#insn-00537d8c) · [`00537da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537d78.md#insn-00537da4)

~~~diff
- 00535b54 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537d84 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535b54 bytes 283b00f0
+ 00537d84 bytes 483b0090
- 00535b5c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535b5c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537d8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537d8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535b5c bytes 088140f9
+ 00537d8c bytes 081147f9
- 00535b74 ["INT_ADD", "register:40f0:8", ["const:535b74:8", "const:4:8"]]
- 00535b74 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537da4 ["INT_ADD", "register:40f0:8", ["const:537da4:8", "const:4:8"]]
+ 00537da4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535b74 bytes 9b8d1c94
+ 00537da4 bytes 57931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8be67313125038ec4f0fb1223d3e619"></a>

### [`00535b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b90.md) → [`00537dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537dc0.md) FUN_00537dc0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537ddc",
      "incomplete_value": true,
      "site": "00537de0",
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
      "definition_site": "00535bac",
      "incomplete_value": true,
      "site": "00535bb0",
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
      "00537dd4",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537de0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537dd4",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537de0",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b90.md#insn-00535b9c) · [`00535ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b90.md#insn-00535ba4) · [`00535bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535b90.md#insn-00535bbc)
- 新版 [`00537dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537dc0.md#insn-00537dcc) · [`00537dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537dc0.md#insn-00537dd4) · [`00537dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537dc0.md#insn-00537dec)

~~~diff
- 00535b9c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537dcc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535b9c bytes 283b00f0
+ 00537dcc bytes 483b0090
- 00535ba4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535ba4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537dd4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537dd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535ba4 bytes 088140f9
+ 00537dd4 bytes 081147f9
- 00535bbc ["INT_ADD", "register:40f0:8", ["const:535bbc:8", "const:4:8"]]
- 00535bbc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537dec ["INT_ADD", "register:40f0:8", ["const:537dec:8", "const:4:8"]]
+ 00537dec ["CALL", null, ["callee:00c5cb00:8"]]
- 00535bbc bytes 898d1c94
+ 00537dec bytes 45931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6045a42b077a8c4830aba68d135275eb"></a>

### [`00535c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c1c.md) → [`00537e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e4c.md) FUN_00537e4c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537e68",
      "incomplete_value": true,
      "site": "00537e6c",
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
      "definition_site": "00535c38",
      "incomplete_value": true,
      "site": "00535c3c",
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
      "00537e60",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537e6c",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537e60",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537e6c",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c1c.md#insn-00535c28) · [`00535c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c1c.md#insn-00535c30) · [`00535c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c1c.md#insn-00535c48)
- 新版 [`00537e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e4c.md#insn-00537e58) · [`00537e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e4c.md#insn-00537e60) · [`00537e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e4c.md#insn-00537e78)

~~~diff
- 00535c28 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537e58 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535c28 bytes 283b00f0
+ 00537e58 bytes 483b0090
- 00535c30 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535c30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537e60 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537e60 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535c30 bytes 088140f9
+ 00537e60 bytes 081147f9
- 00535c48 ["INT_ADD", "register:40f0:8", ["const:535c48:8", "const:4:8"]]
- 00535c48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537e78 ["INT_ADD", "register:40f0:8", ["const:537e78:8", "const:4:8"]]
+ 00537e78 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535c48 bytes 668d1c94
+ 00537e78 bytes 22931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13d6d2e4fb664da15abc15c10af8a704"></a>

### [`00535c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c64.md) → [`00537e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e94.md) FUN_00537e94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00537eb0",
      "incomplete_value": true,
      "site": "00537eb4",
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
      "definition_site": "00535c80",
      "incomplete_value": true,
      "site": "00535c84",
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
      "00537ea8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00537eb4",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00537ea8",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00537eb4",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c64.md#insn-00535c70) · [`00535c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c64.md#insn-00535c78) · [`00535c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535c64.md#insn-00535c90)
- 新版 [`00537ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e94.md#insn-00537ea0) · [`00537ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e94.md#insn-00537ea8) · [`00537ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e94.md#insn-00537ec0)

~~~diff
- 00535c70 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00537ea0 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535c70 bytes 283b00f0
+ 00537ea0 bytes 483b0090
- 00535c78 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535c78 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00537ea8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00537ea8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535c78 bytes 088140f9
+ 00537ea8 bytes 081147f9
- 00535c90 ["INT_ADD", "register:40f0:8", ["const:535c90:8", "const:4:8"]]
- 00535c90 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00537ec0 ["INT_ADD", "register:40f0:8", ["const:537ec0:8", "const:4:8"]]
+ 00537ec0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535c90 bytes 548d1c94
+ 00537ec0 bytes 10931c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93b818b11c1f0c0dd7c06c1706e1bec2"></a>

### [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) → [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) FUN_0053810c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 35件 [`004a2518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md) [`004a539c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a539c.md) [`004a603c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a603c.md) [`004a799c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a799c.md) [`004a7f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 35件 [`004a4748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4748.md) [`004a75cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a75cc.md) [`004a826c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a826c.md) [`004a9bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9bcc.md) [`004aa1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004aa/004aa1a8.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00538118",
      "incomplete_value": false,
      "site": "0053811c",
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
      "definition_site": "00535ee8",
      "incomplete_value": false,
      "site": "00535eec",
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
      "00538118",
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
      "00538118",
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

- 旧版 [`00535eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md#insn-00535eec) · [`00535ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md#insn-00535ee4) · [`00535ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md#insn-00535ee8)
- 新版 [`0053811c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md#insn-0053811c) · [`00538114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md#insn-00538114) · [`00538118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md#insn-00538118)

~~~diff
- 00535eec ["INT_ADD", "register:40f0:8", ["const:535eec:8", "const:4:8"]]
- 00535eec ["CALL", null, ["callee:0043dd18:8"]]
+ 0053811c ["INT_ADD", "register:40f0:8", ["const:53811c:8", "const:4:8"]]
+ 0053811c ["CALL", null, ["callee:0043dd18:8"]]
- 00535eec bytes ff16fc97
+ 0053811c bytes ff16fc97
- 00535ee4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00538114 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00535ee4 bytes 00ecffd0
+ 00538114 bytes 00ecff90
- 00535ee8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00535ee8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00535ee8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00535ee8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00538118 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00538118 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00538118 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00538118 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00535ee8 bytes 001c3f91
+ 00538118 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-885cc48a11d38d47fa532338620e7eae"></a>

### [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) → [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) FUN_00538120

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 32件 [`004a590c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a590c.md) [`004a6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6f8c.md) [`004a726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a726c.md) [`004a919c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a9/004a919c.md) [`004c286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 32件 [`004a7b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7b3c.md) [`004a91bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a91bc.md) [`004a949c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a949c.md) [`004ab3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ab/004ab3cc.md) [`004c4a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4a9c.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.45% / 新版 92.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00538188",
      "incomplete_value": true,
      "site": "00538188",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00535f58",
      "incomplete_value": true,
      "site": "00535f58",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005381c4",
      "incomplete_value": true,
      "site": "005381c4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00535f94",
      "incomplete_value": true,
      "site": "00535f94",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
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
      "00538178",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005381b4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00538178",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005381b4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md#insn-00535f58) · [`00535f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md#insn-00535f94) · [`00535f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md#insn-00535f0c)
- 新版 [`00538188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md#insn-00538188) · [`005381c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md#insn-005381c4) · [`0053813c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md#insn-0053813c)

~~~diff
- 00535f58 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535f58 ["INT_ADD", "register:40f0:8", ["const:535f58:8", "const:4:8"]]
- 00535f58 ["CALLIND", null, ["register:0:8"]]
+ 00538188 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00538188 ["INT_ADD", "register:40f0:8", ["const:538188:8", "const:4:8"]]
+ 00538188 ["CALLIND", null, ["register:0:8"]]
- 00535f58 bytes 20013fd6
+ 00538188 bytes 20013fd6
- 00535f94 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535f94 ["INT_ADD", "register:40f0:8", ["const:535f94:8", "const:4:8"]]
- 00535f94 ["CALLIND", null, ["register:0:8"]]
+ 005381c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005381c4 ["INT_ADD", "register:40f0:8", ["const:5381c4:8", "const:4:8"]]
+ 005381c4 ["CALLIND", null, ["register:0:8"]]
- 00535f94 bytes 20013fd6
+ 005381c4 bytes 20013fd6
- 00535f0c ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 0053813c ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 00535f0c bytes 953900f0
+ 0053813c bytes b5390090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b115d355f67b0799300b89713e57fc78"></a>

### [`00535fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535fcc.md) → [`005381fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005381fc.md) FUN_005381fc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00538218",
      "incomplete_value": true,
      "site": "0053821c",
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
      "definition_site": "00535fe8",
      "incomplete_value": true,
      "site": "00535fec",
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
      "00538210",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "0053821c",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00538210",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "0053821c",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00535fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535fcc.md#insn-00535fd8) · [`00535fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535fcc.md#insn-00535fe0) · [`00535ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535fcc.md#insn-00535ff8)
- 新版 [`00538208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005381fc.md#insn-00538208) · [`00538210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005381fc.md#insn-00538210) · [`00538228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005381fc.md#insn-00538228)

~~~diff
- 00535fd8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00538208 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00535fd8 bytes 283b00f0
+ 00538208 bytes 283b00f0
- 00535fe0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00535fe0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00538210 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00538210 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00535fe0 bytes 088140f9
+ 00538210 bytes 081147f9
- 00535ff8 ["INT_ADD", "register:40f0:8", ["const:535ff8:8", "const:4:8"]]
- 00535ff8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00538228 ["INT_ADD", "register:40f0:8", ["const:538228:8", "const:4:8"]]
+ 00538228 ["CALL", null, ["callee:00c5cb00:8"]]
- 00535ff8 bytes 7a8c1c94
+ 00538228 bytes 36921c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d52d5b5bd6d26db77b95e2da3785a3a4"></a>

### [`00536014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536014.md) → [`00538244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538244.md) FUN_00538244

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004aff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004aff80.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`004b21b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b2/004b21b0.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.39% / 新版 92.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00538304",
      "incomplete_value": true,
      "site": "00538304",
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
      "definition_site": "005360d4",
      "incomplete_value": true,
      "site": "005360d4",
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
      "definition_site": "00538350",
      "incomplete_value": false,
      "site": "00538354",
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
    "old": {
      "definition_site": "00536120",
      "incomplete_value": false,
      "site": "00536124",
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
            "const:f68:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00538264",
      "incomplete_value": false,
      "site": "00538278",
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
            "const:fa2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00536034",
      "incomplete_value": false,
      "site": "00536048",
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
            "const:2d6:8"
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
      "00538264",
      "PARAM",
      [
        "storage",
        "002c12d6",
        null,
        "string"
      ]
    ],
    [
      "00538280",
      "PARAM",
      [
        "storage",
        "002b09b7",
        null,
        null
      ]
    ],
    [
      "005382f0",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00538264",
      "PARAM",
      [
        "storage",
        "002c1fa2",
        null,
        "string"
      ]
    ],
    [
      "00538280",
      "PARAM",
      [
        "storage",
        "002b166e",
        null,
        null
      ]
    ],
    [
      "005382f0",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00536048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536014.md#insn-00536048) · [`00536058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536014.md#insn-00536058) · [`00536034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536014.md#insn-00536034)
- 新版 [`00538278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538244.md#insn-00538278) · [`00538288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538244.md#insn-00538288) · [`00538264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538244.md#insn-00538264)

~~~diff
- 00536048 ["INT_ADD", "register:40f0:8", ["const:536048:8", "const:4:8"]]
- 00536048 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00538278 ["INT_ADD", "register:40f0:8", ["const:538278:8", "const:4:8"]]
+ 00538278 ["CALL", null, ["callee:00c5cd00:8"]]
- 00536048 bytes e68c1c94
+ 00538278 bytes a2921c94
- 00536058 ["INT_ADD", "register:40f0:8", ["const:536058:8", "const:4:8"]]
- 00536058 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00538288 ["INT_ADD", "register:40f0:8", ["const:538288:8", "const:4:8"]]
+ 00538288 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00536058 bytes 928c1c94
+ 00538288 bytes 4e921c94
- 00536034 ["COPY", "tmp:0:8", ["const:2d6:8"]]
- 00536034 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00536034 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00536034 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00538264 ["COPY", "tmp:0:8", ["const:fa2:8"]]
+ 00538264 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00538264 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00538264 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00536034 bytes 00580b91
+ 00538264 bytes 00883e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a06306b3ffced4df4b03d2bedcc49533"></a>

### [`0053621c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053621c.md) → [`0053844c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053844c.md) FUN_0053844c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00538468",
      "incomplete_value": true,
      "site": "0053846c",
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
      "definition_site": "00536238",
      "incomplete_value": true,
      "site": "0053623c",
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
      "00538460",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "0053846c",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00538460",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "0053846c",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00536228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053621c.md#insn-00536228) · [`00536230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053621c.md#insn-00536230) · [`00536248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053621c.md#insn-00536248)
- 新版 [`00538458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053844c.md#insn-00538458) · [`00538460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053844c.md#insn-00538460) · [`00538478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053844c.md#insn-00538478)

~~~diff
- 00536228 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00538458 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00536228 bytes 283b00d0
+ 00538458 bytes 283b00f0
- 00536230 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00536230 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00538460 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00538460 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00536230 bytes 088140f9
+ 00538460 bytes 081147f9
- 00536248 ["INT_ADD", "register:40f0:8", ["const:536248:8", "const:4:8"]]
- 00536248 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00538478 ["INT_ADD", "register:40f0:8", ["const:538478:8", "const:4:8"]]
+ 00538478 ["CALL", null, ["callee:00c5cb00:8"]]
- 00536248 bytes e68b1c94
+ 00538478 bytes a2911c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87ebe12ebc30f03c21b06bb4c73ad090"></a>

### [`00536264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536264.md) → [`00538494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538494.md) FUN_00538494

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "005384b0",
      "incomplete_value": true,
      "site": "005384b4",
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
      "definition_site": "00536280",
      "incomplete_value": true,
      "site": "00536284",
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
      "005384a8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "005384b4",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "005384a8",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "005384b4",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00536270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536264.md#insn-00536270) · [`00536278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536264.md#insn-00536278) · [`00536290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536264.md#insn-00536290)
- 新版 [`005384a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538494.md#insn-005384a0) · [`005384a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538494.md#insn-005384a8) · [`005384c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538494.md#insn-005384c0)

~~~diff
- 00536270 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005384a0 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00536270 bytes 283b00d0
+ 005384a0 bytes 283b00f0
- 00536278 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 00536278 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005384a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 005384a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00536278 bytes 088140f9
+ 005384a8 bytes 081147f9
- 00536290 ["INT_ADD", "register:40f0:8", ["const:536290:8", "const:4:8"]]
- 00536290 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005384c0 ["INT_ADD", "register:40f0:8", ["const:5384c0:8", "const:4:8"]]
+ 005384c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00536290 bytes d48b1c94
+ 005384c0 bytes 90911c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc806e78e2d1fb40cf913449d0de1a4e"></a>

### [`005362d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md) → [`00538504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538504.md) FUN_00538504

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004f91a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md) [`004f92dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004fb3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb3d0.md) [`004fb50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb50c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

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
      "definition_site": "0053852c",
      "incomplete_value": false,
      "site": "0053853c",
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
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005362fc",
      "incomplete_value": false,
      "site": "0053630c",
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
            "const:5c0:8"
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
      "definition_site": "00538554",
      "incomplete_value": false,
      "site": "00538558",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00536324",
      "incomplete_value": false,
      "site": "00536328",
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
            "const:5d0:8"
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
      "definition_site": "00538568",
      "incomplete_value": false,
      "site": "0053857c",
      "value": [
        "leaf",
        "const:4fb50c:8"
      ]
    },
    "old": {
      "definition_site": "00536338",
      "incomplete_value": false,
      "site": "0053634c",
      "value": [
        "leaf",
        "const:4f92dc:8"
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
      "0053851c",
      "READ",
      [
        "storage",
        "00ca65d0",
        null,
        "undefined1"
      ]
    ],
    [
      "0053852c",
      "PARAM",
      [
        "storage",
        "00ca65c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00538554",
      "PARAM",
      [
        "storage",
        "00ca65d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "0053851c",
      "READ",
      [
        "storage",
        "00caa310",
        null,
        "undefined1"
      ]
    ],
    [
      "0053852c",
      "PARAM",
      [
        "storage",
        "00caa300",
        null,
        "undefined8"
      ]
    ],
    [
      "00538554",
      "PARAM",
      [
        "storage",
        "00caa310",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0053630c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md#insn-0053630c) · [`00536328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md#insn-00536328) · [`0053634c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md#insn-0053634c)
- 新版 [`0053853c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538504.md#insn-0053853c) · [`00538558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538504.md#insn-00538558) · [`0053857c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538504.md#insn-0053857c)

~~~diff
- 0053630c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053630c ["INT_ADD", "register:40f0:8", ["const:53630c:8", "const:4:8"]]
- 0053630c ["CALLIND", null, ["register:0:8"]]
+ 0053853c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053853c ["INT_ADD", "register:40f0:8", ["const:53853c:8", "const:4:8"]]
+ 0053853c ["CALLIND", null, ["register:0:8"]]
- 0053630c bytes 00013fd6
+ 0053853c bytes 00013fd6
- 00536328 ["INT_ADD", "register:40f0:8", ["const:536328:8", "const:4:8"]]
- 00536328 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00538558 ["INT_ADD", "register:40f0:8", ["const:538558:8", "const:4:8"]]
+ 00538558 ["CALL", null, ["callee:00c5caa0:8"]]
- 00536328 bytes 968b1c94
+ 00538558 bytes 52911c94
- 0053634c ["INT_ADD", "register:40f0:8", ["const:53634c:8", "const:4:8"]]
- 0053634c ["CALL", null, ["callee:00c5ca80:8"]]
+ 0053857c ["INT_ADD", "register:40f0:8", ["const:53857c:8", "const:4:8"]]
+ 0053857c ["CALL", null, ["callee:00c5ca80:8"]]
- 0053634c bytes 858b1c94
+ 0053857c bytes 41911c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6be85ba5c58841aa62ccfb1debe8db2"></a>

### [`00536380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536380.md) → [`005385b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005385b0.md) FUN_005385b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`004c6124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6124.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`004e3834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3834.md) · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0b0.md)
- 新版 呼出元 3件 [`004c8354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8354.md) [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`004e5a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e5a64.md) · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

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
      "definition_site": "005386a8",
      "incomplete_value": true,
      "site": "005386b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00536478",
      "incomplete_value": true,
      "site": "00536484",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:168:8"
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
      "definition_site": "005386a4",
      "incomplete_value": false,
      "site": "005386b4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00536474",
      "incomplete_value": false,
      "site": "00536484",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "005386a4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005386a8",
      "READ",
      [
        "storage",
        "00c9c168",
        null,
        "pointer"
      ]
    ],
    [
      "005386a8",
      "PARAM",
      [
        "storage",
        "00c68158",
        "_ZTIN5Botan18Invalid_Key_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005386a4",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005386a8",
      "READ",
      [
        "storage",
        "00c9fe88",
        null,
        "pointer"
      ]
    ],
    [
      "005386a8",
      "PARAM",
      [
        "storage",
        "00c6ba78",
        "_ZTIN5Botan18Invalid_Key_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00536484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536380.md#insn-00536484) · [`005363b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536380.md#insn-005363b8) · [`005363f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536380.md#insn-005363f8)
- 新版 [`005386b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005385b0.md#insn-005386b4) · [`005385e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005385b0.md#insn-005385e8) · [`00538628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005385b0.md#insn-00538628)

~~~diff
- 00536484 ["INT_ADD", "register:40f0:8", ["const:536484:8", "const:4:8"]]
- 00536484 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005386b4 ["INT_ADD", "register:40f0:8", ["const:5386b4:8", "const:4:8"]]
+ 005386b4 ["CALL", null, ["callee:00c5cb60:8"]]
- 00536484 bytes 6f8b1c94
+ 005386b4 bytes 2b911c94
- 005363b8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005363b8 ["INT_ADD", "register:40f0:8", ["const:5363b8:8", "const:4:8"]]
- 005363b8 ["CALLIND", null, ["register:0:8"]]
+ 005385e8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005385e8 ["INT_ADD", "register:40f0:8", ["const:5385e8:8", "const:4:8"]]
+ 005385e8 ["CALLIND", null, ["register:0:8"]]
- 005363b8 bytes 20013fd6
+ 005385e8 bytes 20013fd6
- 005363f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005363f8 ["INT_ADD", "register:40f0:8", ["const:5363f8:8", "const:4:8"]]
- 005363f8 ["CALLIND", null, ["register:0:8"]]
+ 00538628 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00538628 ["INT_ADD", "register:40f0:8", ["const:538628:8", "const:4:8"]]
+ 00538628 ["CALLIND", null, ["register:0:8"]]
- 005363f8 bytes 00013fd6
+ 00538628 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d70f9bbc1169aa47e04e3cf30ef13d1"></a>

### [`005364d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005364d4.md) → [`00538704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538704.md) FUN_00538704

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf30.md)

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
      "definition_site": "00538720",
      "incomplete_value": true,
      "site": "00538724",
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
      "definition_site": "005364f0",
      "incomplete_value": true,
      "site": "005364f4",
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
      "00538718",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "00538724",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00538718",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "00538724",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005364e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005364d4.md#insn-005364e0) · [`005364e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005364d4.md#insn-005364e8) · [`00536500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005364d4.md#insn-00536500)
- 新版 [`00538710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538704.md#insn-00538710) · [`00538718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538704.md#insn-00538718) · [`00538730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538704.md#insn-00538730)

~~~diff
- 005364e0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00538710 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005364e0 bytes 283b00d0
+ 00538710 bytes 283b00f0
- 005364e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 005364e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00538718 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 00538718 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005364e8 bytes 088140f9
+ 00538718 bytes 081147f9
- 00536500 ["INT_ADD", "register:40f0:8", ["const:536500:8", "const:4:8"]]
- 00536500 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00538730 ["INT_ADD", "register:40f0:8", ["const:538730:8", "const:4:8"]]
+ 00538730 ["CALL", null, ["callee:00c5cb00:8"]]
- 00536500 bytes 388b1c94
+ 00538730 bytes f4901c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc8ea6c20f8403e2ece296868ead3d21"></a>

### [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) → [`0053874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md) FUN_0053874c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004ced04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ced04.md) [`004f5dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md) [`004f6d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md) [`004f6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md) · 呼出先 8件 [`005366a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366a4.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 4件 [`004d0f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0f34.md) [`004f8004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8004.md) [`004f8f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8f64.md) [`004f9018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f9/004f9018.md) · 呼出先 8件 [`005388d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388d4.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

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
      "definition_site": "00538840",
      "incomplete_value": true,
      "site": "00538848",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00536610",
      "incomplete_value": true,
      "site": "00536618",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00538844",
      "incomplete_value": true,
      "site": "00538848",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00536614",
      "incomplete_value": true,
      "site": "00536618",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00538840",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00538840",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00538844",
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
      "00538840",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "00538840",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00538844",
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

- 旧版 [`00536618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md#insn-00536618) · [`0053656c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md#insn-0053656c) · [`00536598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md#insn-00536598)
- 新版 [`00538848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md#insn-00538848) · [`0053879c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md#insn-0053879c) · [`005387c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md#insn-005387c8)

~~~diff
- 00536618 ["INT_ADD", "register:40f0:8", ["const:536618:8", "const:4:8"]]
- 00536618 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00538848 ["INT_ADD", "register:40f0:8", ["const:538848:8", "const:4:8"]]
+ 00538848 ["CALL", null, ["callee:00c5cb60:8"]]
- 00536618 bytes 0a8b1c94
+ 00538848 bytes c6901c94
- 0053656c ["INT_ADD", "register:40f0:8", ["const:53656c:8", "const:4:8"]]
- 0053656c ["CALL", null, ["callee:00c5d680:8"]]
+ 0053879c ["INT_ADD", "register:40f0:8", ["const:53879c:8", "const:4:8"]]
+ 0053879c ["CALL", null, ["callee:00c5d680:8"]]
- 0053656c bytes fd8d1c94
+ 0053879c bytes b9931c94
- 00536598 ["INT_ADD", "register:40f0:8", ["const:536598:8", "const:4:8"]]
- 00536598 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005387c8 ["INT_ADD", "register:40f0:8", ["const:5387c8:8", "const:4:8"]]
+ 005387c8 ["CALL", null, ["callee:00c5cc50:8"]]
- 00536598 bytes 668b1c94
+ 005387c8 bytes 22911c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dc846d1e9e6e8286299f2ad46cc6905"></a>

### [`005366a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366a4.md) → [`005388d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388d4.md) FUN_005388d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 4件 [`004badf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md) [`0053874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md) [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md) [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005388e0",
      "incomplete_value": false,
      "site": "005388e4",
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
      "definition_site": "005366b0",
      "incomplete_value": false,
      "site": "005366b4",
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
      "005388e0",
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
      "005388e0",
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

- 旧版 [`005366b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366a4.md#insn-005366b4) · [`005366ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366a4.md#insn-005366ac) · [`005366b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366a4.md#insn-005366b0)
- 新版 [`005388e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388d4.md#insn-005388e4) · [`005388dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388d4.md#insn-005388dc) · [`005388e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388d4.md#insn-005388e0)

~~~diff
- 005366b4 ["INT_ADD", "register:40f0:8", ["const:5366b4:8", "const:4:8"]]
- 005366b4 ["CALL", null, ["callee:0043dd18:8"]]
+ 005388e4 ["INT_ADD", "register:40f0:8", ["const:5388e4:8", "const:4:8"]]
+ 005388e4 ["CALL", null, ["callee:0043dd18:8"]]
- 005366b4 bytes 0d15fc97
+ 005388e4 bytes 0d15fc97
- 005366ac ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005388dc ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005366ac bytes 00ecffb0
+ 005388dc bytes 00ecff90
- 005366b0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005366b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005366b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005366b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005388e0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005388e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005388e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005388e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005366b0 bytes 001c3f91
+ 005388e0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5dd45f856cc45677a3215eb84711a0d3"></a>

### [`00536a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536a24.md) → [`00538c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538c54.md) FUN_00538c54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00549dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 3件 [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`0053d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d5a0.md) [`0054c02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c02c.md) · 呼出先 4件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00538c9c",
      "incomplete_value": true,
      "site": "00538c9c",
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
      "definition_site": "00536a6c",
      "incomplete_value": true,
      "site": "00536a6c",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00538c9c",
      "incomplete_value": true,
      "site": "00538c9c",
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
      "definition_site": "00536a6c",
      "incomplete_value": true,
      "site": "00536a6c",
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
      "00538c7c",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00538c88",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "00538c9c",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00538c7c",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00538c88",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "00538c9c",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00536a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536a24.md#insn-00536a3c) · [`00536a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536a24.md#insn-00536a40) · [`00536a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536a24.md#insn-00536a4c)
- 新版 [`00538c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538c54.md#insn-00538c6c) · [`00538c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538c54.md#insn-00538c70) · [`00538c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538c54.md#insn-00538c7c)

~~~diff
- 00536a3c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00538c6c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00536a3c bytes 283b00d0
+ 00538c6c bytes 283b00f0
- 00536a40 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00538c70 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00536a40 bytes 293b00d0
+ 00538c70 bytes 293b00f0
- 00536a4c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:68:8"]]
- 00536a4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00538c7c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d88:8"]]
+ 00538c7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00536a4c bytes 083540f9
+ 00538c7c bytes 08c546f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


# v16.0.4 → v16.1.0 · 最優先の変更候補 (78)

[一覧の目次](README.md)

<a id="compare-405d1455ec702f87f9af6159d71857ae"></a>

### [`00bde474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md) → [`00be1db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1db0.md) _ZN8firebase4auth4user19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util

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
      "definition_site": "00be1ddc",
      "incomplete_value": true,
      "site": "00be1ddc",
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
      "definition_site": "00bde4a0",
      "incomplete_value": true,
      "site": "00bde4a0",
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
      "definition_site": "00be1dc4",
      "incomplete_value": true,
      "site": "00be1dc4",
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
      "definition_site": "00bde488",
      "incomplete_value": true,
      "site": "00bde488",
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
      "definition_site": "00be1dd0",
      "incomplete_value": false,
      "site": "00be1dd4",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde494",
      "incomplete_value": false,
      "site": "00bde498",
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
            "const:8f8:8"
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
      "00be1dc0",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1dd0",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00be1ddc",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1dc0",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1dd0",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00be1ddc",
      "WRITE",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md#insn-00bde498) · [`00bde4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md#insn-00bde4a0) · [`00bde480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md#insn-00bde480)
- 新版 [`00be1dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1db0.md#insn-00be1dd4) · [`00be1ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1db0.md#insn-00be1ddc) · [`00be1dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1db0.md#insn-00be1dbc)

~~~diff
- 00bde498 ["INT_ADD", "register:40f0:8", ["const:bde498:8", "const:4:8"]]
- 00bde498 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1dd4 ["INT_ADD", "register:40f0:8", ["const:be1dd4:8", "const:4:8"]]
+ 00be1dd4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde498 bytes 6af70194
+ 00be1dd4 bytes 63f70194
- 00bde4a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00bde4a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1ddc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed0:8"]]
+ 00be1ddc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde4a0 bytes 603200f9
+ 00be1ddc bytes 606a07f9
- 00bde480 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1dbc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde480 bytes 532a00d0
+ 00be1dbc bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daf9f04c9b8a1df5f7a3384738a8f263"></a>

### [`00bde4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md) → [`00be1df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1df0.md) _ZN8firebase4auth4user19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00be1e1c",
      "incomplete_value": true,
      "site": "00be1e1c",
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
      "definition_site": "00bde4e0",
      "incomplete_value": true,
      "site": "00bde4e0",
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
      "definition_site": "00be1e04",
      "incomplete_value": true,
      "site": "00be1e04",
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
      "definition_site": "00bde4c8",
      "incomplete_value": true,
      "site": "00bde4c8",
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
      "definition_site": "00be1e0c",
      "incomplete_value": false,
      "site": "00be1e14",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde4d0",
      "incomplete_value": false,
      "site": "00bde4d8",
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
            "const:8f8:8"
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
      "00be1e00",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1e0c",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00be1e1c",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1e00",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1e0c",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00be1e1c",
      "WRITE",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md#insn-00bde4d8) · [`00bde4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md#insn-00bde4e0) · [`00bde4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md#insn-00bde4c0)
- 新版 [`00be1e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1df0.md#insn-00be1e14) · [`00be1e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1df0.md#insn-00be1e1c) · [`00be1dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1df0.md#insn-00be1dfc)

~~~diff
- 00bde4d8 ["INT_ADD", "register:40f0:8", ["const:bde4d8:8", "const:4:8"]]
- 00bde4d8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1e14 ["INT_ADD", "register:40f0:8", ["const:be1e14:8", "const:4:8"]]
+ 00be1e14 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde4d8 bytes 5af70194
+ 00be1e14 bytes 53f70194
- 00bde4e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00bde4e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1e1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed0:8"]]
+ 00be1e1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde4e0 bytes 603200f9
+ 00be1e1c bytes 606a07f9
- 00bde4c0 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1dfc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde4c0 bytes 532a00d0
+ 00be1dfc bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32930792f8843382824de52a0c289cff"></a>

### [`00bde4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md) → [`00be1e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e30.md) _ZN8firebase4auth4user10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00be1e60",
      "incomplete_value": true,
      "site": "00be1e60",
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
      "definition_site": "00bde524",
      "incomplete_value": true,
      "site": "00bde524",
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
      "definition_site": "00be1e44",
      "incomplete_value": true,
      "site": "00be1e44",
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
      "definition_site": "00bde508",
      "incomplete_value": true,
      "site": "00bde508",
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
      "definition_site": "00be1e50",
      "incomplete_value": false,
      "site": "00be1e58",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde514",
      "incomplete_value": false,
      "site": "00bde51c",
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
            "const:8f8:8"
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
      "00be1e40",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1e50",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00be1e60",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1e40",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1e50",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00be1e60",
      "WRITE",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md#insn-00bde51c) · [`00bde524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md#insn-00bde524) · [`00bde500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md#insn-00bde500)
- 新版 [`00be1e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e30.md#insn-00be1e58) · [`00be1e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e30.md#insn-00be1e60) · [`00be1e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e30.md#insn-00be1e3c)

~~~diff
- 00bde51c ["INT_ADD", "register:40f0:8", ["const:bde51c:8", "const:4:8"]]
- 00bde51c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1e58 ["INT_ADD", "register:40f0:8", ["const:be1e58:8", "const:4:8"]]
+ 00be1e58 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde51c bytes 49f70194
+ 00be1e58 bytes 42f70194
- 00bde524 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00bde524 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1e60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed0:8"]]
+ 00be1e60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde524 bytes 603200f9
+ 00be1e60 bytes 606a07f9
- 00bde500 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1e3c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde500 bytes 532a00d0
+ 00be1e3c bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9085db337cfca8cb378f02411010bdcc"></a>

### [`00bde538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md) → [`00be1e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e74.md) _ZN8firebase4auth4user10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00be1ea4",
      "incomplete_value": true,
      "site": "00be1ea4",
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
      "definition_site": "00bde568",
      "incomplete_value": true,
      "site": "00bde568",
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
      "definition_site": "00be1e88",
      "incomplete_value": true,
      "site": "00be1e88",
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
      "definition_site": "00bde54c",
      "incomplete_value": true,
      "site": "00bde54c",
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
      "definition_site": "00be1e90",
      "incomplete_value": false,
      "site": "00be1e9c",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde554",
      "incomplete_value": false,
      "site": "00bde560",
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
            "const:8f8:8"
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
      "00be1e84",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1e90",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00be1ea4",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1e84",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1e90",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00be1ea4",
      "WRITE",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md#insn-00bde560) · [`00bde568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md#insn-00bde568) · [`00bde544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md#insn-00bde544)
- 新版 [`00be1e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e74.md#insn-00be1e9c) · [`00be1ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e74.md#insn-00be1ea4) · [`00be1e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1e74.md#insn-00be1e80)

~~~diff
- 00bde560 ["INT_ADD", "register:40f0:8", ["const:bde560:8", "const:4:8"]]
- 00bde560 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1e9c ["INT_ADD", "register:40f0:8", ["const:be1e9c:8", "const:4:8"]]
+ 00be1e9c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde560 bytes 38f70194
+ 00be1e9c bytes 31f70194
- 00bde568 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00bde568 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1ea4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed0:8"]]
+ 00be1ea4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde568 bytes 603200f9
+ 00be1ea4 bytes 606a07f9
- 00bde544 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be1e80 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde544 bytes 532a00d0
+ 00be1e80 bytes b32b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a03aabe6ce6503aedf25a3d5e833183e"></a>

### [`00bde588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md) → [`00be1ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ec4.md) _ZN8firebase4auth4user15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00be1f1c",
      "incomplete_value": true,
      "site": "00be1f1c",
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
      "definition_site": "00bde5e0",
      "incomplete_value": true,
      "site": "00bde5e0",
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
      "definition_site": "00be1ef8",
      "incomplete_value": true,
      "site": "00be1f04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde5bc",
      "incomplete_value": true,
      "site": "00bde5c8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
      "00be1ed8",
      "READ",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1ef8",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1f1c",
      "WRITE",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be1ed8",
      "READ",
      [
        "storage",
        "01156ed8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1ef8",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1f1c",
      "WRITE",
      [
        "storage",
        "01156ed8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md#insn-00bde5c8) · [`00bde5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md#insn-00bde5e0) · [`00bde598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md#insn-00bde598)
- 新版 [`00be1f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ec4.md#insn-00be1f04) · [`00be1f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ec4.md#insn-00be1f1c) · [`00be1ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1ec4.md#insn-00be1ed4)

~~~diff
- 00bde5c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde5c8 ["INT_ADD", "register:40f0:8", ["const:bde5c8:8", "const:4:8"]]
- 00bde5c8 ["CALLIND", null, ["register:0:8"]]
+ 00be1f04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be1f04 ["INT_ADD", "register:40f0:8", ["const:be1f04:8", "const:4:8"]]
+ 00be1f04 ["CALLIND", null, ["register:0:8"]]
- 00bde5c8 bytes 00013fd6
+ 00be1f04 bytes 00013fd6
- 00bde5e0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde5e0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:68:8"]]
- 00bde5e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00be1f1c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00be1f1c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ed8:8"]]
+ 00be1f1c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde5e0 bytes a0a20139
+ 00be1f1c bytes a0623b39
- 00bde598 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00be1ed4 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bde598 bytes 552a00d0
+ 00be1ed4 bytes b52b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e712380c27a189e9615d9c77323ca6e1"></a>

### [`00bde5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md) → [`00be1f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1f30.md) _ZN8firebase4auth4user12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 16.67% / 新版 12.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bde630"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bde650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be1f6c"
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
      "00be1f44",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bde614",
      "READ",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1f58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bde634"
      ]
    ]
  ],
  "added": [
    [
      "00be1f44",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1f50",
      "READ",
      [
        "storage",
        "01156ed8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be1f58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be1f70"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md#insn-00bde60c) · [`00bde630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md#insn-00bde630) · [`00bde638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md#insn-00bde638)
- 新版 [`00be1f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1f30.md#insn-00be1f48)

~~~diff
- 00bde60c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bde60c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00be1f48 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00be1f48 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00bde60c bytes 410200b4
+ 00be1f48 bytes 410200b4
- 00bde630 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bde630 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bde630 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:68:8"]]
- 00bde630 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bde630 bytes bfa20139
- 00bde638 ["INT_ADD", "register:40f0:8", ["const:bde638:8", "const:4:8"]]
- 00bde638 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bde638 bytes 16f70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c97af89cdb36dd96c88166fac20f056"></a>

### [`00bde664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md) → [`00be1fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1fa0.md) _ZN8firebase4auth4user14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be1fe0",
      "incomplete_value": true,
      "site": "00be1fe0",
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
      "definition_site": "00bde6a4",
      "incomplete_value": true,
      "site": "00bde6a4",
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
      "definition_site": "00be1fbc",
      "incomplete_value": true,
      "site": "00be1fbc",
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
      "definition_site": "00bde680",
      "incomplete_value": true,
      "site": "00bde680",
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
      "definition_site": "00be1fc4",
      "incomplete_value": false,
      "site": "00be1fd8",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde688",
      "incomplete_value": false,
      "site": "00bde69c",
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
            "const:8f8:8"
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
      "00be1fb4",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1fc4",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00be1fe0",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be1fb4",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1fc4",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00be1fe0",
      "WRITE",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md#insn-00bde69c) · [`00bde6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md#insn-00bde6a4) · [`00bde670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md#insn-00bde670)
- 新版 [`00be1fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1fa0.md#insn-00be1fd8) · [`00be1fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1fa0.md#insn-00be1fe0) · [`00be1fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be1/00be1fa0.md#insn-00be1fac)

~~~diff
- 00bde69c ["INT_ADD", "register:40f0:8", ["const:bde69c:8", "const:4:8"]]
- 00bde69c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be1fd8 ["INT_ADD", "register:40f0:8", ["const:be1fd8:8", "const:4:8"]]
+ 00be1fd8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde69c bytes e9f60194
+ 00be1fd8 bytes e2f60194
- 00bde6a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
- 00bde6a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be1fe0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed0:8"]]
+ 00be1fe0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde6a4 bytes 803200f9
+ 00be1fe0 bytes 806a07f9
- 00bde670 ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be1fac ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bde670 bytes 542a00d0
+ 00be1fac bytes b42b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7cdaf78b56f72d4c4bd39fef74233f5"></a>

### [`00bde6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md) → [`00be2010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2010.md) _ZN8firebase4auth4user11GetMethodIdENS1_6MethodE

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
      "definition_site": "00be202c",
      "incomplete_value": false,
      "site": "00be2030",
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
      "definition_site": "00bde6f0",
      "incomplete_value": false,
      "site": "00bde6f4",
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
      "definition_site": "00be203c",
      "incomplete_value": true,
      "site": "00be2048",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde700",
      "incomplete_value": true,
      "site": "00bde70c",
      "value": [
        "LOAD",
        "8",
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
      "00be202c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00be203c",
      "DATA",
      [
        "storage",
        "01128070",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be202c",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00be203c",
      "DATA",
      [
        "storage",
        "01156ee0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md#insn-00bde6f4) · [`00bde6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md#insn-00bde6ec) · [`00bde6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md#insn-00bde6f0)
- 新版 [`00be2030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2010.md#insn-00be2030) · [`00be2028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2010.md#insn-00be2028) · [`00be202c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2010.md#insn-00be202c)

~~~diff
- 00bde6f4 ["INT_ADD", "register:40f0:8", ["const:bde6f4:8", "const:4:8"]]
- 00bde6f4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be2030 ["INT_ADD", "register:40f0:8", ["const:be2030:8", "const:4:8"]]
+ 00be2030 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bde6f4 bytes 0ff70194
+ 00be2030 bytes 08f70194
- 00bde6ec ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00be2028 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bde6ec bytes 40b6ffd0
+ 00be2028 bytes 20b6fff0
- 00bde6f0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bde6f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde6f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde6f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be202c ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00be202c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be202c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be202c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde6f0 bytes 00600f91
+ 00be202c bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e3dd99f994ca31f8b75ab7bf61ecc85"></a>

### [`00bde710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md) → [`00be204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be204c.md) _ZN8firebase4auth4user13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be208c",
      "incomplete_value": true,
      "site": "00be208c",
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
      "definition_site": "00bde750",
      "incomplete_value": true,
      "site": "00bde750",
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
      "definition_site": "00be2068",
      "incomplete_value": true,
      "site": "00be2068",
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
      "definition_site": "00bde72c",
      "incomplete_value": true,
      "site": "00bde72c",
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
      "definition_site": "00be2070",
      "incomplete_value": false,
      "site": "00be2084",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde734",
      "incomplete_value": false,
      "site": "00bde748",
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
            "const:8f8:8"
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
      "00be2060",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2070",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00be208c",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2060",
      "READ",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2070",
      "PARAM",
      [
        "storage",
        "002aa557",
        null,
        "string"
      ]
    ],
    [
      "00be208c",
      "WRITE",
      [
        "storage",
        "01156ed0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md#insn-00bde748) · [`00bde750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md#insn-00bde750) · [`00bde71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md#insn-00bde71c)
- 新版 [`00be2084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be204c.md#insn-00be2084) · [`00be208c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be204c.md#insn-00be208c) · [`00be2058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be204c.md#insn-00be2058)

~~~diff
- 00bde748 ["INT_ADD", "register:40f0:8", ["const:bde748:8", "const:4:8"]]
- 00bde748 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2084 ["INT_ADD", "register:40f0:8", ["const:be2084:8", "const:4:8"]]
+ 00be2084 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde748 bytes bef60194
+ 00be2084 bytes b7f60194
- 00bde750 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
- 00bde750 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be208c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed0:8"]]
+ 00be208c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde750 bytes 803200f9
+ 00be208c bytes 806a07f9
- 00bde71c ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be2058 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bde71c bytes 542a00d0
+ 00be2058 bytes b42b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-274059310aa1e21827cbace5ac4ea225"></a>

### [`00bde780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md) → [`00be20bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20bc.md) _ZN8firebase4auth4user10GetFieldIdENS1_5FieldE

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
      "definition_site": "00be20d8",
      "incomplete_value": false,
      "site": "00be20dc",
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
      "definition_site": "00bde79c",
      "incomplete_value": false,
      "site": "00bde7a0",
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
      "definition_site": "00be20e8",
      "incomplete_value": true,
      "site": "00be20f4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde7ac",
      "incomplete_value": true,
      "site": "00bde7b8",
      "value": [
        "LOAD",
        "8",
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
      "00be20d8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00be20e8",
      "DATA",
      [
        "storage",
        "011280e8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be20d8",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00be20e8",
      "DATA",
      [
        "storage",
        "01156f58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md#insn-00bde7a0) · [`00bde798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md#insn-00bde798) · [`00bde79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md#insn-00bde79c)
- 新版 [`00be20dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20bc.md#insn-00be20dc) · [`00be20d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20bc.md#insn-00be20d4) · [`00be20d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20bc.md#insn-00be20d8)

~~~diff
- 00bde7a0 ["INT_ADD", "register:40f0:8", ["const:bde7a0:8", "const:4:8"]]
- 00bde7a0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be20dc ["INT_ADD", "register:40f0:8", ["const:be20dc:8", "const:4:8"]]
+ 00be20dc ["CALL", null, ["callee:00c5fc50:8"]]
- 00bde7a0 bytes e4f60194
+ 00be20dc bytes ddf60194
- 00bde798 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00be20d4 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bde798 bytes 40b6fff0
+ 00be20d4 bytes 40b6ff90
- 00bde79c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bde79c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde79c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde79c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be20d8 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00be20d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be20d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be20d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde79c bytes 003c1691
+ 00be20d8 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64bb0f9a3b6b61a3757323caa51fcd9d"></a>

### [`00bde7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md) → [`00be20f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20f8.md) _ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00be2124",
      "incomplete_value": true,
      "site": "00be2124",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde7e8",
      "incomplete_value": true,
      "site": "00bde7e8",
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
            "const:f0:8"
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
      "definition_site": "00be210c",
      "incomplete_value": true,
      "site": "00be210c",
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
      "definition_site": "00bde7d0",
      "incomplete_value": true,
      "site": "00bde7d0",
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
      "definition_site": "00be2118",
      "incomplete_value": false,
      "site": "00be211c",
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
            "const:42e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde7dc",
      "incomplete_value": false,
      "site": "00bde7e0",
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
            "const:76c:8"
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
      "00be2108",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2118",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00be2124",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2108",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2118",
      "PARAM",
      [
        "storage",
        "002b242e",
        null,
        "string"
      ]
    ],
    [
      "00be2124",
      "WRITE",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md#insn-00bde7e0) · [`00bde7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md#insn-00bde7e8) · [`00bde7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md#insn-00bde7c8)
- 新版 [`00be211c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20f8.md#insn-00be211c) · [`00be2124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20f8.md#insn-00be2124) · [`00be2104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be20f8.md#insn-00be2104)

~~~diff
- 00bde7e0 ["INT_ADD", "register:40f0:8", ["const:bde7e0:8", "const:4:8"]]
- 00bde7e0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be211c ["INT_ADD", "register:40f0:8", ["const:be211c:8", "const:4:8"]]
+ 00be211c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde7e0 bytes 98f60194
+ 00be211c bytes 91f60194
- 00bde7e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
- 00bde7e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be2124 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f60:8"]]
+ 00be2124 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde7e8 bytes 607a00f9
+ 00be2124 bytes 60b207f9
- 00bde7c8 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be2104 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde7c8 bytes 532a00d0
+ 00be2104 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65681f13f4d1acea9a59afdc9cba4fa8"></a>

### [`00bde7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md) → [`00be2138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2138.md) _ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00be2164",
      "incomplete_value": true,
      "site": "00be2164",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde828",
      "incomplete_value": true,
      "site": "00bde828",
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
            "const:f0:8"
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
      "definition_site": "00be214c",
      "incomplete_value": true,
      "site": "00be214c",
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
      "definition_site": "00bde810",
      "incomplete_value": true,
      "site": "00bde810",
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
      "definition_site": "00be2154",
      "incomplete_value": false,
      "site": "00be215c",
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
            "const:42e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde818",
      "incomplete_value": false,
      "site": "00bde820",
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
            "const:76c:8"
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
      "00be2148",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2154",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00be2164",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2148",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2154",
      "PARAM",
      [
        "storage",
        "002b242e",
        null,
        "string"
      ]
    ],
    [
      "00be2164",
      "WRITE",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md#insn-00bde820) · [`00bde828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md#insn-00bde828) · [`00bde808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md#insn-00bde808)
- 新版 [`00be215c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2138.md#insn-00be215c) · [`00be2164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2138.md#insn-00be2164) · [`00be2144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2138.md#insn-00be2144)

~~~diff
- 00bde820 ["INT_ADD", "register:40f0:8", ["const:bde820:8", "const:4:8"]]
- 00bde820 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be215c ["INT_ADD", "register:40f0:8", ["const:be215c:8", "const:4:8"]]
+ 00be215c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde820 bytes 88f60194
+ 00be215c bytes 81f60194
- 00bde828 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
- 00bde828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be2164 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f60:8"]]
+ 00be2164 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde828 bytes 607a00f9
+ 00be2164 bytes 60b207f9
- 00bde808 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be2144 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde808 bytes 532a00d0
+ 00be2144 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e4f694140fc01f82c5d665aec415b6b"></a>

### [`00bde83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md) → [`00be2178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2178.md) _ZN8firebase4auth8userinfo10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00be21a8",
      "incomplete_value": true,
      "site": "00be21a8",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde86c",
      "incomplete_value": true,
      "site": "00bde86c",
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
            "const:f0:8"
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
      "definition_site": "00be218c",
      "incomplete_value": true,
      "site": "00be218c",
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
      "definition_site": "00bde850",
      "incomplete_value": true,
      "site": "00bde850",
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
      "definition_site": "00be2198",
      "incomplete_value": false,
      "site": "00be21a0",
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
            "const:42e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde85c",
      "incomplete_value": false,
      "site": "00bde864",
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
            "const:76c:8"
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
      "00be2188",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2198",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00be21a8",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2188",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2198",
      "PARAM",
      [
        "storage",
        "002b242e",
        null,
        "string"
      ]
    ],
    [
      "00be21a8",
      "WRITE",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md#insn-00bde864) · [`00bde86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md#insn-00bde86c) · [`00bde848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md#insn-00bde848)
- 新版 [`00be21a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2178.md#insn-00be21a0) · [`00be21a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2178.md#insn-00be21a8) · [`00be2184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2178.md#insn-00be2184)

~~~diff
- 00bde864 ["INT_ADD", "register:40f0:8", ["const:bde864:8", "const:4:8"]]
- 00bde864 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be21a0 ["INT_ADD", "register:40f0:8", ["const:be21a0:8", "const:4:8"]]
+ 00be21a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde864 bytes 77f60194
+ 00be21a0 bytes 70f60194
- 00bde86c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
- 00bde86c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be21a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f60:8"]]
+ 00be21a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde86c bytes 607a00f9
+ 00be21a8 bytes 60b207f9
- 00bde848 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be2184 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde848 bytes 532a00d0
+ 00be2184 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05e9b878d5c9cba3d1c01a7b42973090"></a>

### [`00bde880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md) → [`00be21bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be21bc.md) _ZN8firebase4auth8userinfo10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00be21ec",
      "incomplete_value": true,
      "site": "00be21ec",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde8b0",
      "incomplete_value": true,
      "site": "00bde8b0",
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
            "const:f0:8"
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
      "definition_site": "00be21d0",
      "incomplete_value": true,
      "site": "00be21d0",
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
      "definition_site": "00bde894",
      "incomplete_value": true,
      "site": "00bde894",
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
      "definition_site": "00be21d8",
      "incomplete_value": false,
      "site": "00be21e4",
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
            "const:42e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde89c",
      "incomplete_value": false,
      "site": "00bde8a8",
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
            "const:76c:8"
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
      "00be21cc",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be21d8",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00be21ec",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be21cc",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be21d8",
      "PARAM",
      [
        "storage",
        "002b242e",
        null,
        "string"
      ]
    ],
    [
      "00be21ec",
      "WRITE",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md#insn-00bde8a8) · [`00bde8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md#insn-00bde8b0) · [`00bde88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md#insn-00bde88c)
- 新版 [`00be21e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be21bc.md#insn-00be21e4) · [`00be21ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be21bc.md#insn-00be21ec) · [`00be21c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be21bc.md#insn-00be21c8)

~~~diff
- 00bde8a8 ["INT_ADD", "register:40f0:8", ["const:bde8a8:8", "const:4:8"]]
- 00bde8a8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be21e4 ["INT_ADD", "register:40f0:8", ["const:be21e4:8", "const:4:8"]]
+ 00be21e4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde8a8 bytes 66f60194
+ 00be21e4 bytes 5ff60194
- 00bde8b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
- 00bde8b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be21ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f60:8"]]
+ 00be21ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde8b0 bytes 607a00f9
+ 00be21ec bytes 60b207f9
- 00bde88c ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be21c8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bde88c bytes 532a00d0
+ 00be21c8 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d929516f8da6d1bfa42759b8d3ea68e2"></a>

### [`00bde8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md) → [`00be220c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be220c.md) _ZN8firebase4auth8userinfo15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00be2264",
      "incomplete_value": true,
      "site": "00be2264",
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
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde928",
      "incomplete_value": true,
      "site": "00bde928",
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
            "const:f8:8"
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
      "definition_site": "00be2240",
      "incomplete_value": true,
      "site": "00be224c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde904",
      "incomplete_value": true,
      "site": "00bde910",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:f0:8"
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
      "00be2220",
      "READ",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2240",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2264",
      "WRITE",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be2220",
      "READ",
      [
        "storage",
        "01156f68",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2240",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2264",
      "WRITE",
      [
        "storage",
        "01156f68",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md#insn-00bde910) · [`00bde928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md#insn-00bde928) · [`00bde8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md#insn-00bde8e0)
- 新版 [`00be224c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be220c.md#insn-00be224c) · [`00be2264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be220c.md#insn-00be2264) · [`00be221c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be220c.md#insn-00be221c)

~~~diff
- 00bde910 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde910 ["INT_ADD", "register:40f0:8", ["const:bde910:8", "const:4:8"]]
- 00bde910 ["CALLIND", null, ["register:0:8"]]
+ 00be224c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be224c ["INT_ADD", "register:40f0:8", ["const:be224c:8", "const:4:8"]]
+ 00be224c ["CALLIND", null, ["register:0:8"]]
- 00bde910 bytes 00013fd6
+ 00be224c bytes 00013fd6
- 00bde928 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde928 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f8:8"]]
- 00bde928 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00be2264 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00be2264 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f68:8"]]
+ 00be2264 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde928 bytes a0e20339
+ 00be2264 bytes a0a23d39
- 00bde8e0 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00be221c ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bde8e0 bytes 552a00d0
+ 00be221c bytes b52b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4dc812992c0ba475a5b39d922264c64"></a>

### [`00bde93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md) → [`00be2278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2278.md) _ZN8firebase4auth8userinfo12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00be22b4",
      "incomplete_value": true,
      "site": "00be22b4",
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
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde978",
      "incomplete_value": true,
      "site": "00bde978",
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
            "const:f8:8"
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
      "definition_site": "00be22d4",
      "incomplete_value": true,
      "site": "00be22d4",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde998",
      "incomplete_value": true,
      "site": "00bde998",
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
            "const:f0:8"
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
      "definition_site": "00be2290",
      "incomplete_value": true,
      "site": "00be2290",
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
      "definition_site": "00bde954",
      "incomplete_value": true,
      "site": "00bde954",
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
      "00be228c",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2298",
      "READ",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be22b4",
      "WRITE",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be228c",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2298",
      "READ",
      [
        "storage",
        "01156f68",
        null,
        "undefined1"
      ]
    ],
    [
      "00be22b4",
      "WRITE",
      [
        "storage",
        "01156f68",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md#insn-00bde978) · [`00bde994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md#insn-00bde994) · [`00bde998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md#insn-00bde998)
- 新版 [`00be22b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2278.md#insn-00be22b4) · [`00be22d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2278.md#insn-00be22d0) · [`00be22d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2278.md#insn-00be22d4)

~~~diff
- 00bde978 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bde978 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bde978 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f8:8"]]
- 00bde978 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00be22b4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00be22b4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00be22b4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f68:8"]]
+ 00be22b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bde978 bytes bfe20339
+ 00be22b4 bytes bfa23d39
- 00bde994 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde994 ["INT_ADD", "register:40f0:8", ["const:bde994:8", "const:4:8"]]
- 00bde994 ["CALLIND", null, ["register:0:8"]]
+ 00be22d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be22d0 ["INT_ADD", "register:40f0:8", ["const:be22d0:8", "const:4:8"]]
+ 00be22d0 ["CALLIND", null, ["register:0:8"]]
- 00bde994 bytes 00013fd6
+ 00be22d0 bytes 00013fd6
- 00bde998 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
- 00bde998 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bde998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00be22d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f60:8"]]
+ 00be22d4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00be22d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bde998 bytes 9f7a00f9
+ 00be22d4 bytes 9fb207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e857ad3b946870edfb1ea6ea0e0c14c"></a>

### [`00bde9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md) → [`00be22e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be22e8.md) _ZN8firebase4auth8userinfo14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00bde9ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be2328"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bde9c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bde9c0",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bde9c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be232c"
      ]
    ],
    [
      "unmatched:00bde9d0",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be22fc",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2304",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be232c"
      ]
    ],
    [
      "00be230c",
      "PARAM",
      [
        "storage",
        "002b242e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md#insn-00bde9c8) · [`00bde9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md#insn-00bde9e4) · [`00bde9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md#insn-00bde9ec)
- 新版 [`00be2320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be22e8.md#insn-00be2320)

~~~diff
- 00bde9c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bde9c8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bde9c8 bytes 410100b5
- 00bde9e4 ["INT_ADD", "register:40f0:8", ["const:bde9e4:8", "const:4:8"]]
- 00bde9e4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2320 ["INT_ADD", "register:40f0:8", ["const:be2320:8", "const:4:8"]]
+ 00be2320 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bde9e4 bytes 17f60194
+ 00be2320 bytes 10f60194
- 00bde9ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
- 00bde9ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde9ec bytes 807a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a33c2add678d8807f1134c11b4f65b23"></a>

### [`00bdea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md) → [`00be2394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2394.md) _ZN8firebase4auth8userinfo13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be23d4",
      "incomplete_value": true,
      "site": "00be23d4",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdea98",
      "incomplete_value": true,
      "site": "00bdea98",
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
            "const:f0:8"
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
      "definition_site": "00be23b0",
      "incomplete_value": true,
      "site": "00be23b0",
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
      "definition_site": "00bdea74",
      "incomplete_value": true,
      "site": "00bdea74",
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
      "definition_site": "00be23b8",
      "incomplete_value": false,
      "site": "00be23cc",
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
            "const:42e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdea7c",
      "incomplete_value": false,
      "site": "00bdea90",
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
            "const:76c:8"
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
      "00be23a8",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be23b8",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00be23d4",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be23a8",
      "READ",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be23b8",
      "PARAM",
      [
        "storage",
        "002b242e",
        null,
        "string"
      ]
    ],
    [
      "00be23d4",
      "WRITE",
      [
        "storage",
        "01156f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdea90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md#insn-00bdea90) · [`00bdea98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md#insn-00bdea98) · [`00bdea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md#insn-00bdea64)
- 新版 [`00be23cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2394.md#insn-00be23cc) · [`00be23d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2394.md#insn-00be23d4) · [`00be23a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2394.md#insn-00be23a0)

~~~diff
- 00bdea90 ["INT_ADD", "register:40f0:8", ["const:bdea90:8", "const:4:8"]]
- 00bdea90 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be23cc ["INT_ADD", "register:40f0:8", ["const:be23cc:8", "const:4:8"]]
+ 00be23cc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdea90 bytes ecf50194
+ 00be23cc bytes e5f50194
- 00bdea98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
- 00bdea98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be23d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f60:8"]]
+ 00be23d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdea98 bytes 807a00f9
+ 00be23d4 bytes 80b207f9
- 00bdea64 ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be23a0 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bdea64 bytes 542a00d0
+ 00be23a0 bytes b42b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3117598d37e2262e1145fb2ea3185b5f"></a>

### [`00bdeb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md) → [`00be2440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2440.md) _ZN8firebase4auth8metadata19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00be246c",
      "incomplete_value": true,
      "site": "00be246c",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeb30",
      "incomplete_value": true,
      "site": "00bdeb30",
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
            "const:140:8"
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
      "definition_site": "00be2454",
      "incomplete_value": true,
      "site": "00be2454",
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
      "definition_site": "00bdeb18",
      "incomplete_value": true,
      "site": "00bdeb18",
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
      "definition_site": "00be2460",
      "incomplete_value": false,
      "site": "00be2464",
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
            "const:745:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeb24",
      "incomplete_value": false,
      "site": "00bdeb28",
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
            "const:a37:8"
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
      "00be2450",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2460",
      "PARAM",
      [
        "storage",
        "002bea37",
        null,
        "string"
      ]
    ],
    [
      "00be246c",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2450",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2460",
      "PARAM",
      [
        "storage",
        "002bf745",
        null,
        "string"
      ]
    ],
    [
      "00be246c",
      "WRITE",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md#insn-00bdeb28) · [`00bdeb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md#insn-00bdeb30) · [`00bdeb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md#insn-00bdeb10)
- 新版 [`00be2464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2440.md#insn-00be2464) · [`00be246c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2440.md#insn-00be246c) · [`00be244c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2440.md#insn-00be244c)

~~~diff
- 00bdeb28 ["INT_ADD", "register:40f0:8", ["const:bdeb28:8", "const:4:8"]]
- 00bdeb28 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2464 ["INT_ADD", "register:40f0:8", ["const:be2464:8", "const:4:8"]]
+ 00be2464 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdeb28 bytes c6f50194
+ 00be2464 bytes bff50194
- 00bdeb30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
- 00bdeb30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be246c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fb0:8"]]
+ 00be246c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeb30 bytes 60a200f9
+ 00be246c bytes 60da07f9
- 00bdeb10 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be244c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdeb10 bytes 532a00d0
+ 00be244c bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6212d8981437c1539f9329f63b1f0f17"></a>

### [`00bdeb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md) → [`00be2480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2480.md) _ZN8firebase4auth8metadata19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00be24ac",
      "incomplete_value": true,
      "site": "00be24ac",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeb70",
      "incomplete_value": true,
      "site": "00bdeb70",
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
            "const:140:8"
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
      "definition_site": "00be2494",
      "incomplete_value": true,
      "site": "00be2494",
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
      "definition_site": "00bdeb58",
      "incomplete_value": true,
      "site": "00bdeb58",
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
      "definition_site": "00be249c",
      "incomplete_value": false,
      "site": "00be24a4",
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
            "const:745:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeb60",
      "incomplete_value": false,
      "site": "00bdeb68",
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
            "const:a37:8"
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
      "00be2490",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be249c",
      "PARAM",
      [
        "storage",
        "002bea37",
        null,
        "string"
      ]
    ],
    [
      "00be24ac",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2490",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be249c",
      "PARAM",
      [
        "storage",
        "002bf745",
        null,
        "string"
      ]
    ],
    [
      "00be24ac",
      "WRITE",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md#insn-00bdeb68) · [`00bdeb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md#insn-00bdeb70) · [`00bdeb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md#insn-00bdeb50)
- 新版 [`00be24a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2480.md#insn-00be24a4) · [`00be24ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2480.md#insn-00be24ac) · [`00be248c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2480.md#insn-00be248c)

~~~diff
- 00bdeb68 ["INT_ADD", "register:40f0:8", ["const:bdeb68:8", "const:4:8"]]
- 00bdeb68 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be24a4 ["INT_ADD", "register:40f0:8", ["const:be24a4:8", "const:4:8"]]
+ 00be24a4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdeb68 bytes b6f50194
+ 00be24a4 bytes aff50194
- 00bdeb70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
- 00bdeb70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be24ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fb0:8"]]
+ 00be24ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeb70 bytes 60a200f9
+ 00be24ac bytes 60da07f9
- 00bdeb50 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be248c ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdeb50 bytes 532a00d0
+ 00be248c bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6839f8771c548cfa8ce2fc2bd4a00f3d"></a>

### [`00bdeb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md) → [`00be24c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be24c0.md) _ZN8firebase4auth8metadata10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00be24f0",
      "incomplete_value": true,
      "site": "00be24f0",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdebb4",
      "incomplete_value": true,
      "site": "00bdebb4",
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
            "const:140:8"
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
      "definition_site": "00be24d4",
      "incomplete_value": true,
      "site": "00be24d4",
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
      "definition_site": "00bdeb98",
      "incomplete_value": true,
      "site": "00bdeb98",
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
      "definition_site": "00be24e0",
      "incomplete_value": false,
      "site": "00be24e8",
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
            "const:745:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeba4",
      "incomplete_value": false,
      "site": "00bdebac",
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
            "const:a37:8"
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
      "00be24d0",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be24e0",
      "PARAM",
      [
        "storage",
        "002bea37",
        null,
        "string"
      ]
    ],
    [
      "00be24f0",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be24d0",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be24e0",
      "PARAM",
      [
        "storage",
        "002bf745",
        null,
        "string"
      ]
    ],
    [
      "00be24f0",
      "WRITE",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdebac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md#insn-00bdebac) · [`00bdebb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md#insn-00bdebb4) · [`00bdeb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md#insn-00bdeb90)
- 新版 [`00be24e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be24c0.md#insn-00be24e8) · [`00be24f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be24c0.md#insn-00be24f0) · [`00be24cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be24c0.md#insn-00be24cc)

~~~diff
- 00bdebac ["INT_ADD", "register:40f0:8", ["const:bdebac:8", "const:4:8"]]
- 00bdebac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be24e8 ["INT_ADD", "register:40f0:8", ["const:be24e8:8", "const:4:8"]]
+ 00be24e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdebac bytes a5f50194
+ 00be24e8 bytes 9ef50194
- 00bdebb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
- 00bdebb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be24f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fb0:8"]]
+ 00be24f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdebb4 bytes 60a200f9
+ 00be24f0 bytes 60da07f9
- 00bdeb90 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be24cc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdeb90 bytes 532a00d0
+ 00be24cc bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ac13ff0749921d628a24e9a9dcffb47"></a>

### [`00bdebc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md) → [`00be2504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2504.md) _ZN8firebase4auth8metadata10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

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
      "site": "00bdebf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be2534"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00be2518",
      "incomplete_value": true,
      "site": "00be2518",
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
      "definition_site": "00bdebdc",
      "incomplete_value": true,
      "site": "00bdebdc",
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
      "00be2514",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2518",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdebfc"
      ]
    ],
    [
      "unmatched:00bdebe4",
      "PARAM",
      [
        "storage",
        "002bea37",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be2514",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2518",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be2538"
      ]
    ],
    [
      "00be2520",
      "PARAM",
      [
        "storage",
        "002bf745",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md#insn-00bdebf0) · [`00bdebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md#insn-00bdebf8) · [`00bdec08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md#insn-00bdec08)
- 新版 [`00be252c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2504.md#insn-00be252c)

~~~diff
- 00bdebf0 ["INT_ADD", "register:40f0:8", ["const:bdebf0:8", "const:4:8"]]
- 00bdebf0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be252c ["INT_ADD", "register:40f0:8", ["const:be252c:8", "const:4:8"]]
+ 00be252c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdebf0 bytes 94f50194
+ 00be252c bytes 8df50194
- 00bdebf8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
- 00bdebf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdebf8 bytes 60a200f9
- 00bdec08 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bdec08 ["RETURN", null, ["register:0:8"]]
- 00bdec08 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-660aed2882bbabafc039f11f97b885d1"></a>

### [`00bdec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md) → [`00be25c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be25c0.md) _ZN8firebase4auth8metadata12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00be25fc",
      "incomplete_value": true,
      "site": "00be25fc",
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
            "const:fb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdecc0",
      "incomplete_value": true,
      "site": "00bdecc0",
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
            "const:148:8"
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
      "definition_site": "00be261c",
      "incomplete_value": true,
      "site": "00be261c",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdece0",
      "incomplete_value": true,
      "site": "00bdece0",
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
            "const:140:8"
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
      "definition_site": "00be25d8",
      "incomplete_value": true,
      "site": "00be25d8",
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
      "definition_site": "00bdec9c",
      "incomplete_value": true,
      "site": "00bdec9c",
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
      "00be25d4",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be25e0",
      "READ",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ],
    [
      "00be25fc",
      "WRITE",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be25d4",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be25e0",
      "READ",
      [
        "storage",
        "01156fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be25fc",
      "WRITE",
      [
        "storage",
        "01156fb8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md#insn-00bdecc0) · [`00bdecdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md#insn-00bdecdc) · [`00bdece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md#insn-00bdece0)
- 新版 [`00be25fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be25c0.md#insn-00be25fc) · [`00be2618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be25c0.md#insn-00be2618) · [`00be261c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be25c0.md#insn-00be261c)

~~~diff
- 00bdecc0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bdecc0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bdecc0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:148:8"]]
- 00bdecc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00be25fc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00be25fc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00be25fc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb8:8"]]
+ 00be25fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bdecc0 bytes bf220539
+ 00be25fc bytes bfe23e39
- 00bdecdc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdecdc ["INT_ADD", "register:40f0:8", ["const:bdecdc:8", "const:4:8"]]
- 00bdecdc ["CALLIND", null, ["register:0:8"]]
+ 00be2618 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be2618 ["INT_ADD", "register:40f0:8", ["const:be2618:8", "const:4:8"]]
+ 00be2618 ["CALLIND", null, ["register:0:8"]]
- 00bdecdc bytes 00013fd6
+ 00be2618 bytes 00013fd6
- 00bdece0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
- 00bdece0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdece0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00be261c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fb0:8"]]
+ 00be261c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00be261c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bdece0 bytes 9fa200f9
+ 00be261c bytes 9fda07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03a4b7111667076f3b1fc86daa0fbfe3"></a>

### [`00bdecf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md) → [`00be2630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2630.md) _ZN8firebase4auth8metadata14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be2670",
      "incomplete_value": true,
      "site": "00be2670",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bded34",
      "incomplete_value": true,
      "site": "00bded34",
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
            "const:140:8"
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
      "definition_site": "00be264c",
      "incomplete_value": true,
      "site": "00be264c",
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
      "definition_site": "00bded10",
      "incomplete_value": true,
      "site": "00bded10",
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
      "definition_site": "00be2654",
      "incomplete_value": false,
      "site": "00be2668",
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
            "const:745:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bded18",
      "incomplete_value": false,
      "site": "00bded2c",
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
            "const:a37:8"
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
      "00be2644",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2654",
      "PARAM",
      [
        "storage",
        "002bea37",
        null,
        "string"
      ]
    ],
    [
      "00be2670",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2644",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2654",
      "PARAM",
      [
        "storage",
        "002bf745",
        null,
        "string"
      ]
    ],
    [
      "00be2670",
      "WRITE",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bded2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md#insn-00bded2c) · [`00bded34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md#insn-00bded34) · [`00bded00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md#insn-00bded00)
- 新版 [`00be2668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2630.md#insn-00be2668) · [`00be2670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2630.md#insn-00be2670) · [`00be263c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2630.md#insn-00be263c)

~~~diff
- 00bded2c ["INT_ADD", "register:40f0:8", ["const:bded2c:8", "const:4:8"]]
- 00bded2c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2668 ["INT_ADD", "register:40f0:8", ["const:be2668:8", "const:4:8"]]
+ 00be2668 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bded2c bytes 45f50194
+ 00be2668 bytes 3ef50194
- 00bded34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
- 00bded34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be2670 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fb0:8"]]
+ 00be2670 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bded34 bytes 80a200f9
+ 00be2670 bytes 80da07f9
- 00bded00 ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be263c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bded00 bytes 542a00d0
+ 00be263c bytes b42b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d8d7f9cff1152f626dfce0450051751"></a>

### [`00bded64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md) → [`00be26a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26a0.md) _ZN8firebase4auth8metadata11GetMethodIdENS1_6MethodE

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
      "definition_site": "00be26bc",
      "incomplete_value": false,
      "site": "00be26c0",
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
      "definition_site": "00bded80",
      "incomplete_value": false,
      "site": "00bded84",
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
      "definition_site": "00be26cc",
      "incomplete_value": true,
      "site": "00be26d8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bded90",
      "incomplete_value": true,
      "site": "00bded9c",
      "value": [
        "LOAD",
        "8",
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
      "00be26bc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00be26cc",
      "DATA",
      [
        "storage",
        "01128150",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be26bc",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00be26cc",
      "DATA",
      [
        "storage",
        "01156fc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bded84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md#insn-00bded84) · [`00bded7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md#insn-00bded7c) · [`00bded80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md#insn-00bded80)
- 新版 [`00be26c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26a0.md#insn-00be26c0) · [`00be26b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26a0.md#insn-00be26b8) · [`00be26bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26a0.md#insn-00be26bc)

~~~diff
- 00bded84 ["INT_ADD", "register:40f0:8", ["const:bded84:8", "const:4:8"]]
- 00bded84 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be26c0 ["INT_ADD", "register:40f0:8", ["const:be26c0:8", "const:4:8"]]
+ 00be26c0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bded84 bytes 6bf50194
+ 00be26c0 bytes 64f50194
- 00bded7c ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00be26b8 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bded7c bytes 40b6ffd0
+ 00be26b8 bytes 20b6fff0
- 00bded80 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bded80 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bded80 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bded80 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be26bc ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00be26bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be26bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be26bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bded80 bytes 00600f91
+ 00be26bc bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9eabd317be8fb7d3ee20631ba122e306"></a>

### [`00bdeda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md) → [`00be26dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26dc.md) _ZN8firebase4auth8metadata13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be271c",
      "incomplete_value": true,
      "site": "00be271c",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdede0",
      "incomplete_value": true,
      "site": "00bdede0",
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
            "const:140:8"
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
      "definition_site": "00be26f8",
      "incomplete_value": true,
      "site": "00be26f8",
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
      "definition_site": "00bdedbc",
      "incomplete_value": true,
      "site": "00bdedbc",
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
      "definition_site": "00be2700",
      "incomplete_value": false,
      "site": "00be2714",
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
            "const:745:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdedc4",
      "incomplete_value": false,
      "site": "00bdedd8",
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
            "const:a37:8"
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
      "00be26f0",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2700",
      "PARAM",
      [
        "storage",
        "002bea37",
        null,
        "string"
      ]
    ],
    [
      "00be271c",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be26f0",
      "READ",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2700",
      "PARAM",
      [
        "storage",
        "002bf745",
        null,
        "string"
      ]
    ],
    [
      "00be271c",
      "WRITE",
      [
        "storage",
        "01156fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdedd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md#insn-00bdedd8) · [`00bdede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md#insn-00bdede0) · [`00bdedac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md#insn-00bdedac)
- 新版 [`00be2714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26dc.md#insn-00be2714) · [`00be271c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26dc.md#insn-00be271c) · [`00be26e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be26dc.md#insn-00be26e8)

~~~diff
- 00bdedd8 ["INT_ADD", "register:40f0:8", ["const:bdedd8:8", "const:4:8"]]
- 00bdedd8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2714 ["INT_ADD", "register:40f0:8", ["const:be2714:8", "const:4:8"]]
+ 00be2714 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdedd8 bytes 1af50194
+ 00be2714 bytes 13f50194
- 00bdede0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
- 00bdede0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be271c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fb0:8"]]
+ 00be271c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdede0 bytes 80a200f9
+ 00be271c bytes 80da07f9
- 00bdedac ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be26e8 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bdedac bytes 542a00d0
+ 00be26e8 bytes b42b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90d51341b5bccbd889095568889ad3af"></a>

### [`00bdee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md) → [`00be274c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be274c.md) _ZN8firebase4auth8metadata10GetFieldIdENS1_5FieldE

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
      "definition_site": "00be2768",
      "incomplete_value": false,
      "site": "00be276c",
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
      "definition_site": "00bdee2c",
      "incomplete_value": false,
      "site": "00bdee30",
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
      "definition_site": "00be2778",
      "incomplete_value": true,
      "site": "00be2784",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bdee3c",
      "incomplete_value": true,
      "site": "00bdee48",
      "value": [
        "LOAD",
        "8",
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
      "00be2768",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00be2778",
      "DATA",
      [
        "storage",
        "01128160",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be2768",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00be2778",
      "DATA",
      [
        "storage",
        "01156fd0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md#insn-00bdee30) · [`00bdee28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md#insn-00bdee28) · [`00bdee2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md#insn-00bdee2c)
- 新版 [`00be276c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be274c.md#insn-00be276c) · [`00be2764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be274c.md#insn-00be2764) · [`00be2768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be274c.md#insn-00be2768)

~~~diff
- 00bdee30 ["INT_ADD", "register:40f0:8", ["const:bdee30:8", "const:4:8"]]
- 00bdee30 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be276c ["INT_ADD", "register:40f0:8", ["const:be276c:8", "const:4:8"]]
+ 00be276c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdee30 bytes 40f50194
+ 00be276c bytes 39f50194
- 00bdee28 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00be2764 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bdee28 bytes 40b6fff0
+ 00be2764 bytes 40b6ff90
- 00bdee2c ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bdee2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdee2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdee2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be2768 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00be2768 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be2768 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be2768 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdee2c bytes 003c1691
+ 00be2768 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3923501b98333a254b127569e4e1de4e"></a>

### [`00bdee4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md) → [`00be2788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2788.md) _ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00be27b4",
      "incomplete_value": true,
      "site": "00be27b4",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdee78",
      "incomplete_value": true,
      "site": "00bdee78",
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
            "const:168:8"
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
      "definition_site": "00be279c",
      "incomplete_value": true,
      "site": "00be279c",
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
      "definition_site": "00bdee60",
      "incomplete_value": true,
      "site": "00bdee60",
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
      "definition_site": "00be27a8",
      "incomplete_value": false,
      "site": "00be27ac",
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
            "const:10f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdee6c",
      "incomplete_value": false,
      "site": "00bdee70",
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
            "const:46e:8"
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
      "00be2798",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be27a8",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00be27b4",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2798",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be27a8",
      "PARAM",
      [
        "storage",
        "002ae10f",
        null,
        "string"
      ]
    ],
    [
      "00be27b4",
      "WRITE",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md#insn-00bdee70) · [`00bdee78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md#insn-00bdee78) · [`00bdee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md#insn-00bdee58)
- 新版 [`00be27ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2788.md#insn-00be27ac) · [`00be27b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2788.md#insn-00be27b4) · [`00be2794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2788.md#insn-00be2794)

~~~diff
- 00bdee70 ["INT_ADD", "register:40f0:8", ["const:bdee70:8", "const:4:8"]]
- 00bdee70 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be27ac ["INT_ADD", "register:40f0:8", ["const:be27ac:8", "const:4:8"]]
+ 00be27ac ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdee70 bytes f4f40194
+ 00be27ac bytes edf40194
- 00bdee78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
- 00bdee78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be27b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fd8:8"]]
+ 00be27b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdee78 bytes 60b600f9
+ 00be27b4 bytes 60ee07f9
- 00bdee58 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be2794 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdee58 bytes 532a00d0
+ 00be2794 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec76e3f8b433e0443f36c61ae6e2f1f5"></a>

### [`00bdee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md) → [`00be27c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be27c8.md) _ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00be27f4",
      "incomplete_value": true,
      "site": "00be27f4",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeeb8",
      "incomplete_value": true,
      "site": "00bdeeb8",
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
            "const:168:8"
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
      "definition_site": "00be27dc",
      "incomplete_value": true,
      "site": "00be27dc",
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
      "definition_site": "00bdeea0",
      "incomplete_value": true,
      "site": "00bdeea0",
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
      "definition_site": "00be27e4",
      "incomplete_value": false,
      "site": "00be27ec",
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
            "const:10f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeea8",
      "incomplete_value": false,
      "site": "00bdeeb0",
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
            "const:46e:8"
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
      "00be27d8",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be27e4",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00be27f4",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be27d8",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be27e4",
      "PARAM",
      [
        "storage",
        "002ae10f",
        null,
        "string"
      ]
    ],
    [
      "00be27f4",
      "WRITE",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md#insn-00bdeeb0) · [`00bdeeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md#insn-00bdeeb8) · [`00bdee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md#insn-00bdee98)
- 新版 [`00be27ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be27c8.md#insn-00be27ec) · [`00be27f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be27c8.md#insn-00be27f4) · [`00be27d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be27c8.md#insn-00be27d4)

~~~diff
- 00bdeeb0 ["INT_ADD", "register:40f0:8", ["const:bdeeb0:8", "const:4:8"]]
- 00bdeeb0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be27ec ["INT_ADD", "register:40f0:8", ["const:be27ec:8", "const:4:8"]]
+ 00be27ec ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdeeb0 bytes e4f40194
+ 00be27ec bytes ddf40194
- 00bdeeb8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
- 00bdeeb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be27f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fd8:8"]]
+ 00be27f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeeb8 bytes 60b600f9
+ 00be27f4 bytes 60ee07f9
- 00bdee98 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be27d4 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdee98 bytes 532a00d0
+ 00be27d4 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51414dc159a9f7eb5aecfebbdb275ccd"></a>

### [`00bdeecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md) → [`00be2808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2808.md) _ZN8firebase4auth18userprofilebuilder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00be2838",
      "incomplete_value": true,
      "site": "00be2838",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeefc",
      "incomplete_value": true,
      "site": "00bdeefc",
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
            "const:168:8"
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
      "definition_site": "00be281c",
      "incomplete_value": true,
      "site": "00be281c",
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
      "definition_site": "00bdeee0",
      "incomplete_value": true,
      "site": "00bdeee0",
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
      "definition_site": "00be2828",
      "incomplete_value": false,
      "site": "00be2830",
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
            "const:10f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeeec",
      "incomplete_value": false,
      "site": "00bdeef4",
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
            "const:46e:8"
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
      "00be2818",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2828",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00be2838",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2818",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2828",
      "PARAM",
      [
        "storage",
        "002ae10f",
        null,
        "string"
      ]
    ],
    [
      "00be2838",
      "WRITE",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md#insn-00bdeef4) · [`00bdeefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md#insn-00bdeefc) · [`00bdeed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md#insn-00bdeed8)
- 新版 [`00be2830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2808.md#insn-00be2830) · [`00be2838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2808.md#insn-00be2838) · [`00be2814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2808.md#insn-00be2814)

~~~diff
- 00bdeef4 ["INT_ADD", "register:40f0:8", ["const:bdeef4:8", "const:4:8"]]
- 00bdeef4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2830 ["INT_ADD", "register:40f0:8", ["const:be2830:8", "const:4:8"]]
+ 00be2830 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdeef4 bytes d3f40194
+ 00be2830 bytes ccf40194
- 00bdeefc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
- 00bdeefc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be2838 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fd8:8"]]
+ 00be2838 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeefc bytes 60b600f9
+ 00be2838 bytes 60ee07f9
- 00bdeed8 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be2814 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdeed8 bytes 532a00d0
+ 00be2814 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae441bc9a10a75181ee7e9351c5c3a01"></a>

### [`00bdef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md) → [`00be284c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be284c.md) _ZN8firebase4auth18userprofilebuilder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00be287c",
      "incomplete_value": true,
      "site": "00be287c",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdef40",
      "incomplete_value": true,
      "site": "00bdef40",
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
            "const:168:8"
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
      "definition_site": "00be2860",
      "incomplete_value": true,
      "site": "00be2860",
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
      "definition_site": "00bdef24",
      "incomplete_value": true,
      "site": "00bdef24",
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
      "definition_site": "00be2868",
      "incomplete_value": false,
      "site": "00be2874",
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
            "const:10f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdef2c",
      "incomplete_value": false,
      "site": "00bdef38",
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
            "const:46e:8"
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
      "00be285c",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2868",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00be287c",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be285c",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2868",
      "PARAM",
      [
        "storage",
        "002ae10f",
        null,
        "string"
      ]
    ],
    [
      "00be287c",
      "WRITE",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdef38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md#insn-00bdef38) · [`00bdef40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md#insn-00bdef40) · [`00bdef1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md#insn-00bdef1c)
- 新版 [`00be2874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be284c.md#insn-00be2874) · [`00be287c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be284c.md#insn-00be287c) · [`00be2858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be284c.md#insn-00be2858)

~~~diff
- 00bdef38 ["INT_ADD", "register:40f0:8", ["const:bdef38:8", "const:4:8"]]
- 00bdef38 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2874 ["INT_ADD", "register:40f0:8", ["const:be2874:8", "const:4:8"]]
+ 00be2874 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdef38 bytes c2f40194
+ 00be2874 bytes bbf40194
- 00bdef40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
- 00bdef40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be287c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fd8:8"]]
+ 00be287c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdef40 bytes 60b600f9
+ 00be287c bytes 60ee07f9
- 00bdef1c ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00be2858 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bdef1c bytes 532a00d0
+ 00be2858 bytes b32b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-719542917372a5003c1ba90825f7d06c"></a>

### [`00bdef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md) → [`00be289c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be289c.md) _ZN8firebase4auth18userprofilebuilder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00be28f4",
      "incomplete_value": true,
      "site": "00be28f4",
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
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdefb8",
      "incomplete_value": true,
      "site": "00bdefb8",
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
            "const:170:8"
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
      "definition_site": "00be28d0",
      "incomplete_value": true,
      "site": "00be28dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdef94",
      "incomplete_value": true,
      "site": "00bdefa0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
      "00be28b0",
      "READ",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ],
    [
      "00be28d0",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be28f4",
      "WRITE",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be28b0",
      "READ",
      [
        "storage",
        "01156fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00be28d0",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be28f4",
      "WRITE",
      [
        "storage",
        "01156fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdefa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md#insn-00bdefa0) · [`00bdefb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md#insn-00bdefb8) · [`00bdef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md#insn-00bdef70)
- 新版 [`00be28dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be289c.md#insn-00be28dc) · [`00be28f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be289c.md#insn-00be28f4) · [`00be28ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be289c.md#insn-00be28ac)

~~~diff
- 00bdefa0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdefa0 ["INT_ADD", "register:40f0:8", ["const:bdefa0:8", "const:4:8"]]
- 00bdefa0 ["CALLIND", null, ["register:0:8"]]
+ 00be28dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be28dc ["INT_ADD", "register:40f0:8", ["const:be28dc:8", "const:4:8"]]
+ 00be28dc ["CALLIND", null, ["register:0:8"]]
- 00bdefa0 bytes 00013fd6
+ 00be28dc bytes 00013fd6
- 00bdefb8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bdefb8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:170:8"]]
- 00bdefb8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00be28f4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00be28f4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fe0:8"]]
+ 00be28f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bdefb8 bytes a0c20539
+ 00be28f4 bytes a0823f39
- 00bdef70 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00be28ac ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bdef70 bytes 552a00d0
+ 00be28ac bytes b52b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b124b4503ec0c3c6a930594729d9def"></a>

### [`00bdefcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md) → [`00be2908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2908.md) _ZN8firebase4auth18userprofilebuilder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00be2944",
      "incomplete_value": true,
      "site": "00be2944",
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
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf008",
      "incomplete_value": true,
      "site": "00bdf008",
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
            "const:170:8"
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
      "definition_site": "00be2964",
      "incomplete_value": true,
      "site": "00be2964",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf028",
      "incomplete_value": true,
      "site": "00bdf028",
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
            "const:168:8"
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
      "definition_site": "00be2920",
      "incomplete_value": true,
      "site": "00be2920",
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
      "definition_site": "00bdefe4",
      "incomplete_value": true,
      "site": "00bdefe4",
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
      "00be291c",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2928",
      "READ",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2944",
      "WRITE",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be291c",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2928",
      "READ",
      [
        "storage",
        "01156fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2944",
      "WRITE",
      [
        "storage",
        "01156fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md#insn-00bdf008) · [`00bdf024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md#insn-00bdf024) · [`00bdf028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md#insn-00bdf028)
- 新版 [`00be2944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2908.md#insn-00be2944) · [`00be2960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2908.md#insn-00be2960) · [`00be2964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2908.md#insn-00be2964)

~~~diff
- 00bdf008 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bdf008 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bdf008 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:170:8"]]
- 00bdf008 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00be2944 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00be2944 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00be2944 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fe0:8"]]
+ 00be2944 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bdf008 bytes bfc20539
+ 00be2944 bytes bf823f39
- 00bdf024 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdf024 ["INT_ADD", "register:40f0:8", ["const:bdf024:8", "const:4:8"]]
- 00bdf024 ["CALLIND", null, ["register:0:8"]]
+ 00be2960 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be2960 ["INT_ADD", "register:40f0:8", ["const:be2960:8", "const:4:8"]]
+ 00be2960 ["CALLIND", null, ["register:0:8"]]
- 00bdf024 bytes 00013fd6
+ 00be2960 bytes 00013fd6
- 00bdf028 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:168:8"]]
- 00bdf028 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdf028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00be2964 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
+ 00be2964 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00be2964 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bdf028 bytes 9fb600f9
+ 00be2964 bytes 9fee07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7c63eaabd1298a92ce643c2ce8dc21e"></a>

### [`00bdf03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md) → [`00be2978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2978.md) _ZN8firebase4auth18userprofilebuilder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00be29b8",
      "incomplete_value": true,
      "site": "00be29b8",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf07c",
      "incomplete_value": true,
      "site": "00bdf07c",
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
            "const:168:8"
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
      "definition_site": "00be2994",
      "incomplete_value": true,
      "site": "00be2994",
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
      "definition_site": "00bdf058",
      "incomplete_value": true,
      "site": "00bdf058",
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
      "definition_site": "00be299c",
      "incomplete_value": false,
      "site": "00be29b0",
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
            "const:10f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf060",
      "incomplete_value": false,
      "site": "00bdf074",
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
            "const:46e:8"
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
      "00be298c",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be299c",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00be29b8",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be298c",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be299c",
      "PARAM",
      [
        "storage",
        "002ae10f",
        null,
        "string"
      ]
    ],
    [
      "00be29b8",
      "WRITE",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md#insn-00bdf074) · [`00bdf07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md#insn-00bdf07c) · [`00bdf048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md#insn-00bdf048)
- 新版 [`00be29b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2978.md#insn-00be29b0) · [`00be29b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2978.md#insn-00be29b8) · [`00be2984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2978.md#insn-00be2984)

~~~diff
- 00bdf074 ["INT_ADD", "register:40f0:8", ["const:bdf074:8", "const:4:8"]]
- 00bdf074 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be29b0 ["INT_ADD", "register:40f0:8", ["const:be29b0:8", "const:4:8"]]
+ 00be29b0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdf074 bytes 73f40194
+ 00be29b0 bytes 6cf40194
- 00bdf07c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:168:8"]]
- 00bdf07c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be29b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
+ 00be29b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdf07c bytes 80b600f9
+ 00be29b8 bytes 80ee07f9
- 00bdf048 ["COPY", "register:40a0:8", ["const:1128000:8"]]
+ 00be2984 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bdf048 bytes 542a00b0
+ 00be2984 bytes b42b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91f31925a954e15deeaf0df0f0ea80eb"></a>

### [`00bdf0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md) → [`00be29e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be29e8.md) _ZN8firebase4auth18userprofilebuilder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00be2a04",
      "incomplete_value": false,
      "site": "00be2a08",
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
      "definition_site": "00bdf0c8",
      "incomplete_value": false,
      "site": "00bdf0cc",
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
      "definition_site": "00be2a14",
      "incomplete_value": true,
      "site": "00be2a20",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bdf0d8",
      "incomplete_value": true,
      "site": "00bdf0e4",
      "value": [
        "LOAD",
        "8",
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
      "00be2a04",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00be2a14",
      "DATA",
      [
        "storage",
        "01128178",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2a04",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00be2a14",
      "DATA",
      [
        "storage",
        "01156fe8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md#insn-00bdf0cc) · [`00bdf0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md#insn-00bdf0c4) · [`00bdf0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md#insn-00bdf0c8)
- 新版 [`00be2a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be29e8.md#insn-00be2a08) · [`00be2a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be29e8.md#insn-00be2a00) · [`00be2a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be29e8.md#insn-00be2a04)

~~~diff
- 00bdf0cc ["INT_ADD", "register:40f0:8", ["const:bdf0cc:8", "const:4:8"]]
- 00bdf0cc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be2a08 ["INT_ADD", "register:40f0:8", ["const:be2a08:8", "const:4:8"]]
+ 00be2a08 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdf0cc bytes 99f40194
+ 00be2a08 bytes 92f40194
- 00bdf0c4 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00be2a00 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bdf0c4 bytes 40b6ffb0
+ 00be2a00 bytes 20b6fff0
- 00bdf0c8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bdf0c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdf0c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdf0c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be2a04 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00be2a04 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be2a04 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be2a04 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdf0c8 bytes 00600f91
+ 00be2a04 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6343f4eca2982908ffd6eca1f1c87a79"></a>

### [`00bdf0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md) → [`00be2a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2a24.md) _ZN8firebase4auth18userprofilebuilder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00bdf128"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be2a64"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf104"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdf0fc",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdf104",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be2a68"
      ]
    ],
    [
      "unmatched:00bdf10c",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be2a38",
      "READ",
      [
        "storage",
        "01156fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2a40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be2a68"
      ]
    ],
    [
      "00be2a48",
      "PARAM",
      [
        "storage",
        "002ae10f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md#insn-00bdf104) · [`00bdf120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md#insn-00bdf120) · [`00bdf128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md#insn-00bdf128)
- 新版 [`00be2a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2a24.md#insn-00be2a5c)

~~~diff
- 00bdf104 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bdf104 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bdf104 bytes 410100b5
- 00bdf120 ["INT_ADD", "register:40f0:8", ["const:bdf120:8", "const:4:8"]]
- 00bdf120 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2a5c ["INT_ADD", "register:40f0:8", ["const:be2a5c:8", "const:4:8"]]
+ 00be2a5c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdf120 bytes 48f40194
+ 00be2a5c bytes 41f40194
- 00bdf128 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:168:8"]]
- 00bdf128 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdf128 bytes 80b600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46ecf2d77a18f1db30f9e1fdfbe64ff2"></a>

### [`00bdf158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md) → [`00be2a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2a94.md) _ZN8firebase4auth18userprofilebuilder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00be2ab0",
      "incomplete_value": false,
      "site": "00be2ab4",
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
      "definition_site": "00bdf174",
      "incomplete_value": false,
      "site": "00bdf178",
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
      "definition_site": "00be2ac0",
      "incomplete_value": true,
      "site": "00be2acc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bdf184",
      "incomplete_value": true,
      "site": "00bdf190",
      "value": [
        "LOAD",
        "8",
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
      "00be2ab0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00be2ac0",
      "DATA",
      [
        "storage",
        "01128198",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be2ab0",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00be2ac0",
      "DATA",
      [
        "storage",
        "01157008",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md#insn-00bdf178) · [`00bdf170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md#insn-00bdf170) · [`00bdf174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md#insn-00bdf174)
- 新版 [`00be2ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2a94.md#insn-00be2ab4) · [`00be2aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2a94.md#insn-00be2aac) · [`00be2ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2a94.md#insn-00be2ab0)

~~~diff
- 00bdf178 ["INT_ADD", "register:40f0:8", ["const:bdf178:8", "const:4:8"]]
- 00bdf178 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be2ab4 ["INT_ADD", "register:40f0:8", ["const:be2ab4:8", "const:4:8"]]
+ 00be2ab4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bdf178 bytes 6ef40194
+ 00be2ab4 bytes 67f40194
- 00bdf170 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00be2aac ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bdf170 bytes 40b6ffd0
+ 00be2aac bytes 40b6ff90
- 00bdf174 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bdf174 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdf174 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdf174 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be2ab0 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00be2ab0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be2ab0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be2ab0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdf174 bytes 003c1691
+ 00be2ab0 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50cec1ab0931335ea7999e6afb918c95"></a>

### [`00bdf194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md) → [`00be2ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2ad0.md) _ZN8firebase4auth18CacheUserMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ef80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef80.md) · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 1件 [`00c628a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c628a0.md) · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.05% / 新版 78.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 17件, `store_condition` 1件, `store_destination` 5件

アドレスに依存する影響 `branch_value` 4件, `store_condition` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00be2b14",
      "incomplete_value": true,
      "site": "00be2b14",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf1d8",
      "incomplete_value": true,
      "site": "00bdf1d8",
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
            "const:40:8"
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
      "definition_site": "00be2b6c",
      "incomplete_value": true,
      "site": "00be2b6c",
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
            "const:ed0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf230",
      "incomplete_value": true,
      "site": "00bdf230",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00be2bc4",
      "incomplete_value": true,
      "site": "00be2bc4",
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
            "const:f60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf288",
      "incomplete_value": true,
      "site": "00bdf288",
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
            "const:f0:8"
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
      "00be2ae8",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2af8",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00be2b14",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be2ae8",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2af8",
      "PARAM",
      [
        "storage",
        "002bcf4a",
        null,
        "string"
      ]
    ],
    [
      "00be2b14",
      "WRITE",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md#insn-00bdf1d0) · [`00bdf1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md#insn-00bdf1d8) · [`00bdf1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md#insn-00bdf1fc)
- 新版 [`00be2b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2ad0.md#insn-00be2b0c) · [`00be2b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2ad0.md#insn-00be2b14) · [`00be2b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2ad0.md#insn-00be2b38)

~~~diff
- 00bdf1d0 ["INT_ADD", "register:40f0:8", ["const:bdf1d0:8", "const:4:8"]]
- 00bdf1d0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00be2b0c ["INT_ADD", "register:40f0:8", ["const:be2b0c:8", "const:4:8"]]
+ 00be2b0c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bdf1d0 bytes 1cf40194
+ 00be2b0c bytes 15f40194
- 00bdf1d8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:40:8"]]
- 00bdf1d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00be2b14 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:eb0:8"]]
+ 00be2b14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdf1d8 bytes a02200f9
+ 00be2b14 bytes a05a07f9
- 00bdf1fc ["INT_ADD", "register:40f0:8", ["const:bdf1fc:8", "const:4:8"]]
- 00bdf1fc ["CALL", null, ["callee:00c5fb80:8"]]
+ 00be2b38 ["INT_ADD", "register:40f0:8", ["const:be2b38:8", "const:4:8"]]
+ 00be2b38 ["CALL", null, ["callee:00c5fb80:8"]]
- 00bdf1fc bytes 19f40194
+ 00be2b38 bytes 12f40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-482f58604193c5db633317d66c31ac33"></a>

### [`00bdf380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md) → [`00be2cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2cbc.md) _ZN8firebase4auth18ReleaseUserClassesEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5efa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efa0.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c628c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c628c0.md) · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.58% / 新版 85.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 10件

アドレスに依存する影響 `branch_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00be2cf8",
      "incomplete_value": true,
      "site": "00be2cf8",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf3bc",
      "incomplete_value": true,
      "site": "00bdf3bc",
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
            "const:48:8"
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
      "definition_site": "00be2d18",
      "incomplete_value": true,
      "site": "00be2d18",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf3dc",
      "incomplete_value": true,
      "site": "00bdf3dc",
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
            "const:40:8"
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
      "definition_site": "00be2d44",
      "incomplete_value": true,
      "site": "00be2d44",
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
      "definition_site": "00bdf408",
      "incomplete_value": true,
      "site": "00bdf408",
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
      "00be2cd0",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2ce0",
      "READ",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2cf8",
      "WRITE",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00be2cd0",
      "READ",
      [
        "storage",
        "01156eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2ce0",
      "READ",
      [
        "storage",
        "01156eb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00be2cf8",
      "WRITE",
      [
        "storage",
        "01156eb8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md#insn-00bdf3bc) · [`00bdf3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md#insn-00bdf3d8) · [`00bdf3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md#insn-00bdf3dc)
- 新版 [`00be2cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2cbc.md#insn-00be2cf8) · [`00be2d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2cbc.md#insn-00be2d14) · [`00be2d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be2/00be2cbc.md#insn-00be2d18)

~~~diff
- 00bdf3bc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bdf3bc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bdf3bc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:48:8"]]
- 00bdf3bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00be2cf8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00be2cf8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00be2cf8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:eb8:8"]]
+ 00be2cf8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bdf3bc bytes bf220139
+ 00be2cf8 bytes bfe23a39
- 00bdf3d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdf3d8 ["INT_ADD", "register:40f0:8", ["const:bdf3d8:8", "const:4:8"]]
- 00bdf3d8 ["CALLIND", null, ["register:0:8"]]
+ 00be2d14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be2d14 ["INT_ADD", "register:40f0:8", ["const:be2d14:8", "const:4:8"]]
+ 00be2d14 ["CALLIND", null, ["register:0:8"]]
- 00bdf3d8 bytes 00013fd6
+ 00be2d14 bytes 00013fd6
- 00bdf3dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00bdf3dc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdf3dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00be2d18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb0:8"]]
+ 00be2d18 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00be2d18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bdf3dc bytes 9f2200f9
+ 00be2d18 bytes 9f5a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a8a1c2db2b0dfe512459d43e15d5772"></a>

### [`00bdf728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf728.md) → [`00be3064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3064.md) _ZNK8firebase4auth4User12display_nameEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 5件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf728"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf72c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf72c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdf728",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdf72c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdf730",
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
      "00be3064",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00be3068",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00be306c",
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

- 旧版 [`00bdf728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf728.md#insn-00bdf728) · [`00bdf72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf728.md#insn-00bdf72c) · [`00bdf730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf728.md#insn-00bdf730)

~~~diff
- 00bdf728 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bdf728 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bdf728 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bdf728 bytes f50f1df8
- 00bdf72c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bdf72c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bdf72c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bdf72c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdf72c bytes f44f01a9
- 00bdf730 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bdf730 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bdf730 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bdf730 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdf730 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-492d9afc258a2ed13b8f3ef13d6013cc"></a>

### [`00bdf7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf7cc.md) → [`00be3108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3108.md) _ZNK8firebase4auth4User12phone_numberEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be3138",
      "incomplete_value": true,
      "site": "00be3144",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf7fc",
      "incomplete_value": true,
      "site": "00bdf808",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf86c"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00be31a8"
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
      "00be3138",
      "READ",
      [
        "storage",
        "01128118",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdf84c",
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
      "00be3138",
      "READ",
      [
        "storage",
        "01156f88",
        null,
        "undefined8"
      ]
    ],
    [
      "00be3188",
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

- 旧版 [`00bdf808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf7cc.md#insn-00bdf808) · [`00bdf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf7cc.md#insn-00bdf86c)
- 新版 [`00be3144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3108.md#insn-00be3144) · [`00be31a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3108.md#insn-00be31a8)

~~~diff
- 00bdf808 ["INT_ADD", "register:40f0:8", ["const:bdf808:8", "const:4:8"]]
- 00bdf808 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be3144 ["INT_ADD", "register:40f0:8", ["const:be3144:8", "const:4:8"]]
+ 00be3144 ["CALL", null, ["callee:00499dd4:8"]]
- 00bdf808 bytes e7e0e297
+ 00be3144 bytes 24dbe297
- 00bdf86c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bdf86c ["RETURN", null, ["register:0:8"]]
- 00bdf86c bytes c0035fd6
+ 00be31a8 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00be31a8 ["RETURN", null, ["register:0:8"]]
+ 00be31a8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7d98f10d6f8a44cf708950ab89b494d"></a>

### [`00bdf870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf870.md) → [`00be31ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be31ac.md) _ZNK8firebase4auth4User9photo_urlEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c620.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ff40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff40.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bdf8a4",
      "incomplete_value": true,
      "site": "00bdf8ac",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bdf8a0",
      "incomplete_value": true,
      "site": "00bdf8ac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
      "unmatched:00bdf8a0",
      "READ",
      [
        "storage",
        "01128120",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdf8f0",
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
      "00be31dc",
      "READ",
      [
        "storage",
        "01156f90",
        null,
        "undefined8"
      ]
    ],
    [
      "00be322c",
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

- 旧版 [`00bdf8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf870.md#insn-00bdf8ac) · [`00bdf888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf870.md#insn-00bdf888) · [`00bdf890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf870.md#insn-00bdf890)
- 新版 [`00be31e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be31ac.md#insn-00be31e8) · [`00be31c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be31ac.md#insn-00be31c4) · [`00be31cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be31ac.md#insn-00be31cc)

~~~diff
- 00bdf8ac ["INT_ADD", "register:40f0:8", ["const:bdf8ac:8", "const:4:8"]]
- 00bdf8ac ["CALL", null, ["callee:00499dd4:8"]]
+ 00be31e8 ["INT_ADD", "register:40f0:8", ["const:be31e8:8", "const:4:8"]]
+ 00be31e8 ["CALL", null, ["callee:00499dd4:8"]]
- 00bdf8ac bytes bee0e297
+ 00be31e8 bytes fbdae297
- 00bdf888 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bdf888 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00be31c4 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00be31c4 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00bdf888 bytes c90200b4
+ 00be31c4 bytes c90200b4
- 00bdf890 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00bdf890 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00be31cc ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
+ 00be31cc ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00bdf890 bytes 950200b4
+ 00be31cc bytes 950200b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c34960b261dbfc3d7f7b6d391ed0932"></a>

### [`00bdf914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf914.md) → [`00be3250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3250.md) _ZNK8firebase4auth4User11provider_idEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 25.00% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bdf938",
      "incomplete_value": true,
      "site": "00bdf93c",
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
            "register:4048:8"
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
      "definition_site": "00be3280",
      "incomplete_value": true,
      "site": "00be328c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf944",
      "incomplete_value": true,
      "site": "00bdf950",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:108:8"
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
      "definition_site": "00bdf958",
      "incomplete_value": true,
      "site": "00bdf95c",
      "value": [
        "live",
        "register:40a0:8"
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
      "00be3280",
      "READ",
      [
        "storage",
        "01128108",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bdf994",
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
      "00be3280",
      "READ",
      [
        "storage",
        "01156f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00be32d0",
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

- 旧版 [`00bdf93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf914.md#insn-00bdf93c) · [`00bdf950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf914.md#insn-00bdf950) · [`00bdf95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf914.md#insn-00bdf95c)
- 新版 [`00be3278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3250.md#insn-00be3278) · [`00be328c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3250.md#insn-00be328c) · [`00be3298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3250.md#insn-00be3298)

~~~diff
- 00bdf93c ["INT_ADD", "register:40f0:8", ["const:bdf93c:8", "const:4:8"]]
- 00bdf93c ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be3278 ["INT_ADD", "register:40f0:8", ["const:be3278:8", "const:4:8"]]
+ 00be3278 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bdf93c bytes 9df20194
+ 00be3278 bytes 96f20194
- 00bdf950 ["INT_ADD", "register:40f0:8", ["const:bdf950:8", "const:4:8"]]
- 00bdf950 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be328c ["INT_ADD", "register:40f0:8", ["const:be328c:8", "const:4:8"]]
+ 00be328c ["CALL", null, ["callee:00499dd4:8"]]
- 00bdf950 bytes 95e0e297
+ 00be328c bytes d2dae297
- 00bdf95c ["INT_ADD", "register:40f0:8", ["const:bdf95c:8", "const:4:8"]]
- 00bdf95c ["CALL", null, ["callee:00c5fbb0:8"]]
+ 00be3298 ["INT_ADD", "register:40f0:8", ["const:be3298:8", "const:4:8"]]
+ 00be3298 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bdf95c bytes 4df20194
+ 00be3298 bytes 46f20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0aa18e26b9efa335d3b61cfb96e51d3"></a>

### [`00bdf9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md) → [`00be32f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be32f4.md) _ZN8firebase4auth15ReadTokenResultEP8_jobjectPNS0_18FutureCallbackDataINSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00be3468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3468.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.70% / 新版 83.70%

CFGの説明率　旧版 25.00% / 新版 15.79%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf9c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf9c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdf9cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdf9c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdf9cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdf9e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be3304",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00be3308",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00be3324",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdf9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md#insn-00bdf9c8) · [`00bdf9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md#insn-00bdf9cc) · [`00bdf9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md#insn-00bdf9e8)

~~~diff
- 00bdf9c8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bdf9c8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bdf9c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00bdf9c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdf9c8 bytes f44f05a9
- 00bdf9cc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bdf9cc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bdf9cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00bdf9cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdf9cc bytes fd7b06a9
- 00bdf9e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00bdf9e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bdf9e8 bytes e80f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5fcde17397d897bd9c9016a00169c73"></a>

### [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) → [`00be3468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3468.md) _ZN8firebase4auth4User8GetTokenEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bda0.md) · 呼出先 17件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b452cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md) [`00bdf9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md) [`00be26c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5f6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6c0.md) · 呼出先 17件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00b48c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48c08.md) [`00be32f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be32f4.md) [`00be6004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6004.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 91.41% / 新版 91.41%

CFGの説明率　旧版 6.25% / 新版 2.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdfb54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be35d0",
      "incomplete_value": true,
      "site": "00be35d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:aa8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdfc94",
      "incomplete_value": true,
      "site": "00bdfc94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d88:8"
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
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be3490"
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
      "unmatched:00bdfb54",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdfb5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be3574"
      ]
    ],
    [
      "00be34c4",
      "READ",
      [
        "storage",
        "00c9c9e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00be3490",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be3498",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be3574"
      ]
    ],
    [
      "00be34c4",
      "READ",
      [
        "storage",
        "00ca0708",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdfb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md#insn-00bdfb54) · [`00bdfb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md#insn-00bdfb5c) · [`00bdfb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md#insn-00bdfb9c)
- 新版 [`00be34d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3468.md#insn-00be34d8)

~~~diff
- 00bdfb54 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00bdfb54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00bdfb54 bytes e91f00f9
- 00bdfb5c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00bdfb5c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bdfb5c bytes e90600b4
- 00bdfb9c ["INT_ADD", "register:40f0:8", ["const:bdfb9c:8", "const:4:8"]]
- 00bdfb9c ["CALL", null, ["callee:00c5fa90:8"]]
+ 00be34d8 ["INT_ADD", "register:40f0:8", ["const:be34d8:8", "const:4:8"]]
+ 00be34d8 ["CALL", null, ["callee:00c5fa90:8"]]
- 00bdfb9c bytes 75f10194
+ 00be34d8 bytes 6ef10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccf46882fbea4fc7befb71cc453468fe"></a>

### [`00bdfe90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md) → [`00be37cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be37cc.md) _ZNK8firebase4auth4User13provider_dataEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bde0.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c5f700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f700.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.35% / 新版 67.35%

CFGの説明率　旧版 21.12% / 新版 28.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 12件, `unresolved_call_alignment` 14件, `unresolved_store_alignment` 35件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdfe90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdfe90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bdfe94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bdfe90",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdfe94",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bdfe98",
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
      "00be37cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00be37d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be37d4",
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

- 旧版 [`00bdfe90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md#insn-00bdfe90) · [`00bdfe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md#insn-00bdfe94) · [`00bdfe98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md#insn-00bdfe98)

~~~diff
- 00bdfe90 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00bdfe90 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00bdfe90 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00bdfe90 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bdfe90 bytes fc6fbaa9
- 00bdfe94 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bdfe94 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bdfe94 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bdfe94 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdfe94 bytes fa6701a9
- 00bdfe98 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bdfe98 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bdfe98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bdfe98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bdfe98 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e07c75e5cf81719241252e3314fd73bd"></a>

### [`00be06e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be06e8.md) → [`00be4024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4024.md) _ZNK8firebase4auth22AndroidWrappedUserInfo3uidEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 28.57% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be4050",
      "incomplete_value": true,
      "site": "00be405c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be0714",
      "incomplete_value": true,
      "site": "00be0720",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
      "00be4050",
      "READ",
      [
        "storage",
        "01128100",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be4050",
      "READ",
      [
        "storage",
        "01156f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be06e8.md#insn-00be0720) · [`00be0704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be06e8.md#insn-00be0704) · [`00be070c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be06e8.md#insn-00be070c)
- 新版 [`00be405c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4024.md#insn-00be405c) · [`00be4040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4024.md#insn-00be4040) · [`00be4048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4024.md#insn-00be4048)

~~~diff
- 00be0720 ["INT_ADD", "register:40f0:8", ["const:be0720:8", "const:4:8"]]
- 00be0720 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be405c ["INT_ADD", "register:40f0:8", ["const:be405c:8", "const:4:8"]]
+ 00be405c ["CALL", null, ["callee:00499dd4:8"]]
- 00be0720 bytes 21dde297
+ 00be405c bytes 5ed7e297
- 00be0704 ["INT_ADD", "register:40f0:8", ["const:be0704:8", "const:4:8"]]
- 00be0704 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be4040 ["INT_ADD", "register:40f0:8", ["const:be4040:8", "const:4:8"]]
+ 00be4040 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00be0704 bytes 2bef0194
+ 00be4040 bytes 24ef0194
- 00be070c ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00be070c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00be4048 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
+ 00be4048 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00be070c bytes f50000b4
+ 00be4048 bytes f50000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fc5517be849bd9885eb8e2f159f1bb0"></a>

### [`00be076c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be076c.md) → [`00be40a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be40a8.md) _ZNK8firebase4auth22AndroidWrappedUserInfo5emailEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be40d4",
      "incomplete_value": true,
      "site": "00be40e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be0798",
      "incomplete_value": true,
      "site": "00be07a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:128:8"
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
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00be07ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00be4128"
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
      "00be40d4",
      "READ",
      [
        "storage",
        "01128128",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be40d4",
      "READ",
      [
        "storage",
        "01156f98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be07a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be076c.md#insn-00be07a4) · [`00be07ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be076c.md#insn-00be07ec)
- 新版 [`00be40e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be40a8.md#insn-00be40e0) · [`00be4128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be40a8.md#insn-00be4128)

~~~diff
- 00be07a4 ["INT_ADD", "register:40f0:8", ["const:be07a4:8", "const:4:8"]]
- 00be07a4 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be40e0 ["INT_ADD", "register:40f0:8", ["const:be40e0:8", "const:4:8"]]
+ 00be40e0 ["CALL", null, ["callee:00499dd4:8"]]
- 00be07a4 bytes 00dde297
+ 00be40e0 bytes 3dd7e297
- 00be07ec ["COPY", "register:0:8", ["register:40f0:8"]]
- 00be07ec ["RETURN", null, ["register:0:8"]]
- 00be07ec bytes c0035fd6
+ 00be4128 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00be4128 ["RETURN", null, ["register:0:8"]]
+ 00be4128 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e4c68330f988369ca3ecaa418c40271"></a>

### [`00be07f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md) → [`00be412c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be412c.md) _ZNK8firebase4auth22AndroidWrappedUserInfo12display_nameEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.85% / 新版 84.85%

CFGの説明率　旧版 11.11% / 新版 10.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be07f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be07f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be07f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be07f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be07f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be07f8",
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
      "00be412c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00be4130",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00be4134",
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

- 旧版 [`00be07f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md#insn-00be07f0) · [`00be07f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md#insn-00be07f4) · [`00be07f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md#insn-00be07f8)

~~~diff
- 00be07f0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00be07f0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00be07f0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00be07f0 bytes f50f1df8
- 00be07f4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00be07f4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00be07f4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00be07f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be07f4 bytes f44f01a9
- 00be07f8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00be07f8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00be07f8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00be07f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be07f8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b65169004b4530813f093081081e68a"></a>

### [`00be0874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md) → [`00be41b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be41b0.md) _ZNK8firebase4auth22AndroidWrappedUserInfo9photo_urlEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c620.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ff40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff40.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 10.00% / 新版 9.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be41c8",
      "incomplete_value": true,
      "site": "00be41cc",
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
      "definition_site": "00be088c",
      "incomplete_value": true,
      "site": "00be0890",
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
            "register:4048:8"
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
    "new": null,
    "old": {
      "definition_site": "00be08a4",
      "incomplete_value": true,
      "site": "00be08ac",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00be08a0",
      "incomplete_value": true,
      "site": "00be08ac",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:120:8"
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
      "unmatched:00be08a0",
      "READ",
      [
        "storage",
        "01128120",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be41dc",
      "READ",
      [
        "storage",
        "01156f90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md#insn-00be0890) · [`00be08ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md#insn-00be08ac) · [`00be08b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md#insn-00be08b8)
- 新版 [`00be41cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be41b0.md#insn-00be41cc) · [`00be41e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be41b0.md#insn-00be41e8) · [`00be41f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be41b0.md#insn-00be41f4)

~~~diff
- 00be0890 ["INT_ADD", "register:40f0:8", ["const:be0890:8", "const:4:8"]]
- 00be0890 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be41cc ["INT_ADD", "register:40f0:8", ["const:be41cc:8", "const:4:8"]]
+ 00be41cc ["CALL", null, ["callee:00c5fcd0:8"]]
- 00be0890 bytes c8ee0194
+ 00be41cc bytes c1ee0194
- 00be08ac ["INT_ADD", "register:40f0:8", ["const:be08ac:8", "const:4:8"]]
- 00be08ac ["CALL", null, ["callee:00499dd4:8"]]
+ 00be41e8 ["INT_ADD", "register:40f0:8", ["const:be41e8:8", "const:4:8"]]
+ 00be41e8 ["CALL", null, ["callee:00499dd4:8"]]
- 00be08ac bytes bedce297
+ 00be41e8 bytes fbd6e297
- 00be08b8 ["INT_ADD", "register:40f0:8", ["const:be08b8:8", "const:4:8"]]
- 00be08b8 ["CALL", null, ["callee:00c5fbb0:8"]]
+ 00be41f4 ["INT_ADD", "register:40f0:8", ["const:be41f4:8", "const:4:8"]]
+ 00be41f4 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00be08b8 bytes 76ee0194
+ 00be41f4 bytes 6fee0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7e218b179b14f81c79a366430b00e97"></a>

### [`00be08f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be08f8.md) → [`00be4234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4234.md) _ZNK8firebase4auth22AndroidWrappedUserInfo11provider_idEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be4260",
      "incomplete_value": true,
      "site": "00be426c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be0924",
      "incomplete_value": true,
      "site": "00be0930",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:108:8"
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
      "00be4260",
      "READ",
      [
        "storage",
        "01128108",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be4260",
      "READ",
      [
        "storage",
        "01156f78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be08f8.md#insn-00be0930) · [`00be0914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be08f8.md#insn-00be0914) · [`00be091c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be08f8.md#insn-00be091c)
- 新版 [`00be426c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4234.md#insn-00be426c) · [`00be4250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4234.md#insn-00be4250) · [`00be4258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4234.md#insn-00be4258)

~~~diff
- 00be0930 ["INT_ADD", "register:40f0:8", ["const:be0930:8", "const:4:8"]]
- 00be0930 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be426c ["INT_ADD", "register:40f0:8", ["const:be426c:8", "const:4:8"]]
+ 00be426c ["CALL", null, ["callee:00499dd4:8"]]
- 00be0930 bytes 9ddce297
+ 00be426c bytes dad6e297
- 00be0914 ["INT_ADD", "register:40f0:8", ["const:be0914:8", "const:4:8"]]
- 00be0914 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be4250 ["INT_ADD", "register:40f0:8", ["const:be4250:8", "const:4:8"]]
+ 00be4250 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00be0914 bytes a7ee0194
+ 00be4250 bytes a0ee0194
- 00be091c ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00be091c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00be4258 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
+ 00be4258 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00be091c bytes f50000b4
+ 00be4258 bytes f50000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd528596f6b4e9f0e67492ee75d6ed20"></a>

### [`00be097c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be097c.md) → [`00be42b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be42b8.md) _ZNK8firebase4auth22AndroidWrappedUserInfo12phone_numberEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 42.86% / 新版 27.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be097c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0980"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0980"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be097c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be0980",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be0984",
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
      "00be42b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00be42bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00be42c0",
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

- 旧版 [`00be097c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be097c.md#insn-00be097c) · [`00be0980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be097c.md#insn-00be0980) · [`00be0984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be097c.md#insn-00be0984)

~~~diff
- 00be097c ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00be097c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00be097c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00be097c bytes f50f1df8
- 00be0980 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00be0980 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00be0980 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00be0980 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be0980 bytes f44f01a9
- 00be0984 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00be0984 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00be0984 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00be0984 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be0984 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-130c17e47694ef48eca8fee1efe92f8a"></a>

### [`00be0a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md) → [`00be433c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be433c.md) _ZN8firebase4auth22AndroidWrappedUserInfoD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c627d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c627d0.md)

変更の種類 call, call_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be4358",
      "incomplete_value": true,
      "site": "00be435c",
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
      "definition_site": "00be0a1c",
      "incomplete_value": true,
      "site": "00be0a20",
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0a38"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00be4374"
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
      "00be4350",
      "READ",
      [
        "storage",
        "00c9cd90",
        null,
        "pointer"
      ]
    ],
    [
      "00be435c",
      "DATA",
      [
        "storage",
        "00c93c40",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "unmatched:00be0a38",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be4350",
      "READ",
      [
        "storage",
        "00ca0ab0",
        null,
        "pointer"
      ]
    ],
    [
      "00be435c",
      "DATA",
      [
        "storage",
        "00c97960",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00be4374",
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

- 旧版 [`00be0a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md#insn-00be0a38) · [`00be0a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md#insn-00be0a0c)
- 新版 [`00be4374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be433c.md#insn-00be4374) · [`00be4348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be433c.md#insn-00be4348)

~~~diff
- 00be0a38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00be0a38 ["INT_ADD", "register:40f0:8", ["const:be0a38:8", "const:4:8"]]
- 00be0a38 ["CALLIND", null, ["register:0:8"]]
- 00be0a38 bytes 00013fd6
+ 00be4374 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be4374 ["INT_ADD", "register:40f0:8", ["const:be4374:8", "const:4:8"]]
+ 00be4374 ["CALLIND", null, ["register:0:8"]]
+ 00be4374 bytes 00013fd6
- 00be0a0c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00be4348 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00be0a0c bytes e9050090
+ 00be4348 bytes e9050090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6073581ba87023f6d05b5efb92c75bc0"></a>

### [`00be0a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a64.md) → [`00be43a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be43a0.md) _ZN8firebase4auth4User14UpdatePasswordEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd5110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5110.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 96.52% / 新版 96.52%

CFGの説明率　旧版 10.53% / 新版 9.52%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0a8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be43c8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be43f0",
      "incomplete_value": true,
      "site": "00be43fc",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": {
      "definition_site": "00be0ab4",
      "incomplete_value": true,
      "site": "00be0ac0",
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
            "const:10:8"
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
      "unmatched:00be0a8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be443c",
      "READ",
      [
        "storage",
        "01128090",
        null,
        "undefined8"
      ]
    ],
    [
      "00be44f4",
      "READ",
      [
        "storage",
        "00c9cd48",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00be43c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be443c",
      "READ",
      [
        "storage",
        "01156f00",
        null,
        "undefined8"
      ]
    ],
    [
      "00be44f4",
      "READ",
      [
        "storage",
        "00ca0a68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a64.md#insn-00be0a8c) · [`00be0ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a64.md#insn-00be0ac0) · [`00be0b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a64.md#insn-00be0b14)
- 新版 [`00be43fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be43a0.md#insn-00be43fc) · [`00be4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be43a0.md#insn-00be4450)

~~~diff
- 00be0a8c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00be0a8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00be0a8c bytes e91f00f9
- 00be0ac0 ["INT_ADD", "register:40f0:8", ["const:be0ac0:8", "const:4:8"]]
- 00be0ac0 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00be43fc ["INT_ADD", "register:40f0:8", ["const:be43fc:8", "const:4:8"]]
+ 00be43fc ["CALL", null, ["callee:00c5fa90:8"]]
- 00be0ac0 bytes aced0194
+ 00be43fc bytes a5ed0194
- 00be0b14 ["INT_ADD", "register:40f0:8", ["const:be0b14:8", "const:4:8"]]
- 00be0b14 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be4450 ["INT_ADD", "register:40f0:8", ["const:be4450:8", "const:4:8"]]
+ 00be4450 ["CALL", null, ["callee:00499dd4:8"]]
- 00be0b14 bytes 24dce297
+ 00be4450 bytes 61d6e297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41dab1abe612cb5ca2749ad37bd02b22"></a>

### [`00be0c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md) → [`00be45c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be45c8.md) _ZN8firebase4auth4User17UpdateUserProfileERKNS1_11UserProfileE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 19件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 19件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00bd5110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5110.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 85.96% / 新版 85.96%

CFGの説明率　旧版 18.46% / 新版 21.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 20件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0c90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0c90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be0c94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be0c90",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be0c94",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be0c98",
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
      "00be45cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00be45d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be45d4",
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

- 旧版 [`00be0c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md#insn-00be0c90) · [`00be0c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md#insn-00be0c94) · [`00be0c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md#insn-00be0c98)

~~~diff
- 00be0c90 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00be0c90 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00be0c90 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00be0c90 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be0c90 bytes fc6f06a9
- 00be0c94 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00be0c94 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00be0c94 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00be0c94 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be0c94 bytes fa6707a9
- 00be0c98 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00be0c98 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00be0c98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00be0c98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be0c98 bytes f85f08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ca9d6193865e13ad0842bf760dc5f5e"></a>

### [`00be10b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be10b4.md) → [`00be49f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be49f0.md) _ZN8firebase4auth4User18LinkWithCredentialERKNS0_10CredentialE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd4994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4994.md) [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 4.76% / 新版 3.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be10c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be10c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be10dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be10c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be10dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be4a5c",
      "READ",
      [
        "storage",
        "011280a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be4a04",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00be4a18",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be4a5c",
      "READ",
      [
        "storage",
        "01156f10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be10c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be10b4.md#insn-00be10c8) · [`00be10dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be10b4.md#insn-00be10dc) · [`00be1130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be10b4.md#insn-00be1130)
- 新版 [`00be4a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be49f0.md#insn-00be4a6c)

~~~diff
- 00be10c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00be10c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00be10c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00be10c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be10c8 bytes fd7b07a9
- 00be10dc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00be10dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00be10dc bytes e91700f9
- 00be1130 ["INT_ADD", "register:40f0:8", ["const:be1130:8", "const:4:8"]]
- 00be1130 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be4a6c ["INT_ADD", "register:40f0:8", ["const:be4a6c:8", "const:4:8"]]
+ 00be4a6c ["CALL", null, ["callee:00499dd4:8"]]
- 00be1130 bytes 9ddae297
+ 00be4a6c bytes dad4e297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb99d4784dc36b92a846ed8055274431"></a>

### [`00be128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md) → [`00be4bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4bc8.md) _ZNK8firebase4auth4User16LinkWithProviderEPNS0_21FederatedAuthProviderE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be4c04",
      "incomplete_value": true,
      "site": "00be4c08",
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
            "const:992:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be12c8",
      "incomplete_value": false,
      "site": "00be12cc",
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
            "const:bb2:8"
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
    "new": null,
    "old": {
      "definition_site": "00be12dc",
      "incomplete_value": true,
      "site": "00be12ec",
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
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00be12e4",
      "incomplete_value": false,
      "site": "00be12ec",
      "value": [
        "leaf",
        "const:0:8"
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
      "unmatched:00be12c8",
      "PARAM",
      [
        "storage",
        "002b5bb2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be4c04",
      "PARAM",
      [
        "storage",
        "002b6992",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be12cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md#insn-00be12cc) · [`00be12ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md#insn-00be12ec) · [`00be12c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md#insn-00be12c4)
- 新版 [`00be4c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4bc8.md#insn-00be4c08) · [`00be4c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4bc8.md#insn-00be4c28) · [`00be4c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4bc8.md#insn-00be4c00)

~~~diff
- 00be12cc ["INT_ADD", "register:40f0:8", ["const:be12cc:8", "const:4:8"]]
- 00be12cc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be4c08 ["INT_ADD", "register:40f0:8", ["const:be4c08:8", "const:4:8"]]
+ 00be4c08 ["CALL", null, ["callee:00c5fc50:8"]]
- 00be12cc bytes 19ec0194
+ 00be4c08 bytes 12ec0194
- 00be12ec ["INT_ADD", "register:40f0:8", ["const:be12ec:8", "const:4:8"]]
- 00be12ec ["CALL", null, ["callee:00c5f830:8"]]
+ 00be4c28 ["INT_ADD", "register:40f0:8", ["const:be4c28:8", "const:4:8"]]
+ 00be4c28 ["CALL", null, ["callee:00c5f830:8"]]
- 00be12ec bytes 09eb0194
+ 00be4c28 bytes 02eb0194
- 00be12c4 ["COPY", "register:4000:8", ["const:2b5000:8"]]
+ 00be4c00 ["COPY", "register:4000:8", ["const:2b6000:8"]]
- 00be12c4 bytes a0b6ff90
+ 00be4c00 bytes 80b6ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6da5a2beb1f60a20a595520811127405"></a>

### [`00be1310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1310.md) → [`00be4c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4c4c.md) _ZN8firebase4auth4User6UnlinkEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd4994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4994.md) [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.36% / 新版 76.36%

CFGの説明率　旧版 5.56% / 新版 2.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be1314"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be1314"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be1318"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be1314",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be1318",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be131c",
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
      "00be4c50",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be4c54",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00be4c58",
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

- 旧版 [`00be1314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1310.md#insn-00be1314) · [`00be1318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1310.md#insn-00be1318) · [`00be131c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1310.md#insn-00be131c)

~~~diff
- 00be1314 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00be1314 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00be1314 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00be1314 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be1314 bytes fa6703a9
- 00be1318 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00be1318 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00be1318 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00be1318 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be1318 bytes f85f04a9
- 00be131c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00be131c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00be131c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00be131c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be131c bytes f65705a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c5e642e4471f6b6ebdcf34b63974865"></a>

### [`00be1518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md) → [`00be4e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be4/00be4e54.md) _ZN8firebase4auth4User27UpdatePhoneNumberCredentialERKNS0_19PhoneAuthCredentialE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 16件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1420.md) [`00bd5f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5f50.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 16件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd4d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4d5c.md) [`00bd988c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd988c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.30% / 新版 81.30%

CFGの説明率　旧版 6.67% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 11件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be151c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be151c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be1520"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be151c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be1520",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be1524",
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
      "00be4e58",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00be4e5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00be4e60",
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

- 旧版 [`00be151c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md#insn-00be151c) · [`00be1520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md#insn-00be1520) · [`00be1524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md#insn-00be1524)

~~~diff
- 00be151c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00be151c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00be151c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00be151c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be151c bytes fa6704a9
- 00be1520 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00be1520 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00be1520 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00be1520 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be1520 bytes f85f05a9
- 00be1524 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00be1524 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00be1524 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00be1524 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be1524 bytes f65706a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b74d26842606275ae629f55956b59a96"></a>

### [`00be1764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1764.md) → [`00be50a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be50a0.md) _ZN8firebase4auth4User6ReloadEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd5110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5110.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 13.33% / 新版 26.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be178c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be50c8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be1794"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be178c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be1794",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be5194"
      ]
    ],
    [
      "unmatched:00be179c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be5194"
      ]
    ]
  ],
  "added": [
    [
      "00be50c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be50d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be5194"
      ]
    ],
    [
      "00be50d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be5194"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be178c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1764.md#insn-00be178c) · [`00be1794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1764.md#insn-00be1794) · [`00be179c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1764.md#insn-00be179c)

~~~diff
- 00be178c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00be178c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00be178c bytes e91f00f9
- 00be1794 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00be1794 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 00be1794 bytes 290600b4
- 00be179c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00be179c ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 00be179c bytes e80500b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb882d368218179981d5b5e4bbcb1b73"></a>

### [`00be1954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1954.md) → [`00be5290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5290.md) _ZN8firebase4auth4User14ReauthenticateERKNS0_10CredentialE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd5110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5110.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 85.58% / 新版 85.58%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be197c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be52b8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be1984"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be197c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be1984",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be538c"
      ]
    ],
    [
      "unmatched:00be198c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be538c"
      ]
    ]
  ],
  "added": [
    [
      "00be52b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be52c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be538c"
      ]
    ],
    [
      "00be52c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be538c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1954.md#insn-00be197c) · [`00be1984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1954.md#insn-00be1984) · [`00be198c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1954.md#insn-00be198c)

~~~diff
- 00be197c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00be197c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00be197c bytes e91f00f9
- 00be1984 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00be1984 ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00be1984 bytes 690600b4
- 00be198c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00be198c ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00be198c bytes 280600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ad3c7f6e464206e4c451fb9ef688a76"></a>

### [`00be1b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1b4c.md) → [`00be5488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5488.md) _ZN8firebase4auth4User29ReauthenticateAndRetrieveDataERKNS0_10CredentialE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd4994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd4994.md) [`00bd947c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd9/00bd947c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 98.99% / 新版 98.99%

CFGの説明率　旧版 53.33% / 新版 42.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be5558",
      "incomplete_value": true,
      "site": "00be5558",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1c1c",
      "incomplete_value": true,
      "site": "00be1c1c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d50:8"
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
      "definition_site": "00be54f4",
      "incomplete_value": true,
      "site": "00be5504",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1bb8",
      "incomplete_value": true,
      "site": "00be1bc8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00be1c40",
      "incomplete_value": true,
      "site": "00be1c50",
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
      "00be54f4",
      "READ",
      [
        "storage",
        "011280c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5554",
      "READ",
      [
        "storage",
        "00c9cd50",
        null,
        "pointer"
      ]
    ],
    [
      "00be5558",
      "DATA",
      [
        "storage",
        "00bd5b40",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be54f4",
      "READ",
      [
        "storage",
        "01156f38",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5554",
      "READ",
      [
        "storage",
        "00ca0a70",
        null,
        "pointer"
      ]
    ],
    [
      "00be5558",
      "DATA",
      [
        "storage",
        "00bd947c",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be1bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1b4c.md#insn-00be1bc8) · [`00be1c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1b4c.md#insn-00be1c50) · [`00be1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1b4c.md#insn-00be1c70)
- 新版 [`00be5504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5488.md#insn-00be5504) · [`00be558c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5488.md#insn-00be558c) · [`00be55ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5488.md#insn-00be55ac)

~~~diff
- 00be1bc8 ["INT_ADD", "register:40f0:8", ["const:be1bc8:8", "const:4:8"]]
- 00be1bc8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be5504 ["INT_ADD", "register:40f0:8", ["const:be5504:8", "const:4:8"]]
+ 00be5504 ["CALL", null, ["callee:00499dd4:8"]]
- 00be1bc8 bytes f7d7e297
+ 00be5504 bytes 34d2e297
- 00be1c50 ["INT_ADD", "register:40f0:8", ["const:be1c50:8", "const:4:8"]]
- 00be1c50 ["CALL", null, ["callee:00c5f830:8"]]
+ 00be558c ["INT_ADD", "register:40f0:8", ["const:be558c:8", "const:4:8"]]
+ 00be558c ["CALL", null, ["callee:00c5f830:8"]]
- 00be1c50 bytes b0e80194
+ 00be558c bytes a9e80194
- 00be1c70 ["INT_ADD", "register:40f0:8", ["const:be1c70:8", "const:4:8"]]
- 00be1c70 ["CALL", null, ["callee:00c5fb90:8"]]
+ 00be55ac ["INT_ADD", "register:40f0:8", ["const:be55ac:8", "const:4:8"]]
+ 00be55ac ["CALL", null, ["callee:00c5fb90:8"]]
- 00be1c70 bytes 80e90194
+ 00be55ac bytes 79e90194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-589061789db3ff05fc4b105ab4e2a3b6"></a>

### [`00be1d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md) → [`00be5660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5660.md) _ZNK8firebase4auth4User26ReauthenticateWithProviderEPNS0_21FederatedAuthProviderE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f830.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be569c",
      "incomplete_value": false,
      "site": "00be56a0",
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
            "const:992:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1d60",
      "incomplete_value": false,
      "site": "00be1d64",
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
            "const:bb2:8"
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
      "00be569c",
      "PARAM",
      [
        "storage",
        "002b5bb2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be569c",
      "PARAM",
      [
        "storage",
        "002b6992",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be1d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md#insn-00be1d64) · [`00be1d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md#insn-00be1d5c) · [`00be1d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md#insn-00be1d60)
- 新版 [`00be56a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5660.md#insn-00be56a0) · [`00be5698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5660.md#insn-00be5698) · [`00be569c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5660.md#insn-00be569c)

~~~diff
- 00be1d64 ["INT_ADD", "register:40f0:8", ["const:be1d64:8", "const:4:8"]]
- 00be1d64 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be56a0 ["INT_ADD", "register:40f0:8", ["const:be56a0:8", "const:4:8"]]
+ 00be56a0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00be1d64 bytes 73e90194
+ 00be56a0 bytes 6ce90194
- 00be1d5c ["COPY", "register:4000:8", ["const:2b5000:8"]]
+ 00be5698 ["COPY", "register:4000:8", ["const:2b6000:8"]]
- 00be1d5c bytes a0b6ff90
+ 00be5698 bytes 80b6ffb0
- 00be1d60 ["COPY", "tmp:0:8", ["const:bb2:8"]]
- 00be1d60 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00be1d60 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00be1d60 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be569c ["COPY", "tmp:0:8", ["const:992:8"]]
+ 00be569c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be569c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be569c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00be1d60 bytes 00c82e91
+ 00be569c bytes 00482691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12294d5505374ed359e8a9ff2cec4bd2"></a>

### [`00be1da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1da8.md) → [`00be56e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be56e4.md) _ZN8firebase4auth4User21SendEmailVerificationEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd5110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5110.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 99.02% / 新版 99.02%

CFGの説明率　旧版 80.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00be1e1c",
      "incomplete_value": true,
      "site": "00be1e20",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be5770",
      "incomplete_value": true,
      "site": "00be5774",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:200:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1e34",
      "incomplete_value": true,
      "site": "00be1e38",
      "value": [
        "LOAD",
        "8",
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
                "const:200:8"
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
    "new": null,
    "old": {
      "definition_site": "00be1e2c",
      "incomplete_value": true,
      "site": "00be1e38",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:d8:8"
              ]
            ]
          ]
        ]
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
      "00be5768",
      "READ",
      [
        "storage",
        "011280d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5804",
      "READ",
      [
        "storage",
        "00c9cd48",
        null,
        "pointer"
      ]
    ],
    [
      "00be5804",
      "PARAM",
      [
        "storage",
        "00bd17d4",
        "_ZN8firebase4auth14FutureCallbackIvEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be5768",
      "READ",
      [
        "storage",
        "01156f48",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5804",
      "READ",
      [
        "storage",
        "00ca0a68",
        null,
        "pointer"
      ]
    ],
    [
      "00be5804",
      "PARAM",
      [
        "storage",
        "00bd5110",
        "_ZN8firebase4auth14FutureCallbackIvEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be1e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1da8.md#insn-00be1e20) · [`00be1e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1da8.md#insn-00be1e38) · [`00be1ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1da8.md#insn-00be1ed8)
- 新版 [`00be575c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be56e4.md#insn-00be575c) · [`00be5774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be56e4.md#insn-00be5774) · [`00be5814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be56e4.md#insn-00be5814)

~~~diff
- 00be1e20 ["INT_ADD", "register:40f0:8", ["const:be1e20:8", "const:4:8"]]
- 00be1e20 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be575c ["INT_ADD", "register:40f0:8", ["const:be575c:8", "const:4:8"]]
+ 00be575c ["CALL", null, ["callee:00c5fcd0:8"]]
- 00be1e20 bytes 64e90194
+ 00be575c bytes 5de90194
- 00be1e38 ["INT_ADD", "register:40f0:8", ["const:be1e38:8", "const:4:8"]]
- 00be1e38 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be5774 ["INT_ADD", "register:40f0:8", ["const:be5774:8", "const:4:8"]]
+ 00be5774 ["CALL", null, ["callee:00499dd4:8"]]
- 00be1e38 bytes 5bd7e297
+ 00be5774 bytes 98d1e297
- 00be1ed8 ["INT_ADD", "register:40f0:8", ["const:be1ed8:8", "const:4:8"]]
- 00be1ed8 ["CALL", null, ["callee:00c5fb90:8"]]
+ 00be5814 ["INT_ADD", "register:40f0:8", ["const:be5814:8", "const:4:8"]]
+ 00be5814 ["CALL", null, ["callee:00c5fb90:8"]]
- 00be1ed8 bytes e6e80194
+ 00be5814 bytes dfe80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-752e8d4a91e675458bd3a12bc290f8f3"></a>

### [`00be21c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be21c0.md) → [`00be5afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5afc.md) _ZN8firebase4auth4User6DeleteEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdb0.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00be25b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5f6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6d0.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bd5110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd5/00bd5110.md) [`00be5eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5eec.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 52.63% / 新版 55.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be21e8"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00be5be0",
      "incomplete_value": false,
      "site": "00be5be0",
      "value": [
        "leaf",
        "const:be5eec:8"
      ]
    },
    "old": {
      "definition_site": "00be22a4",
      "incomplete_value": false,
      "site": "00be22a4",
      "value": [
        "leaf",
        "const:be25b0:8"
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be5b24"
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
      "unmatched:00be21e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be5b80",
      "READ",
      [
        "storage",
        "011280d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5be0",
      "DATA",
      [
        "storage",
        "00be25b0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be5b24",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00be5b80",
      "READ",
      [
        "storage",
        "01156f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5be0",
      "DATA",
      [
        "storage",
        "00be5eec",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be21e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be21c0.md#insn-00be21e8) · [`00be2218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be21c0.md#insn-00be2218) · [`00be2238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be21c0.md#insn-00be2238)
- 新版 [`00be5b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5afc.md#insn-00be5b54) · [`00be5b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5afc.md#insn-00be5b74)

~~~diff
- 00be21e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00be21e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00be21e8 bytes e91f00f9
- 00be2218 ["INT_ADD", "register:40f0:8", ["const:be2218:8", "const:4:8"]]
- 00be2218 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00be5b54 ["INT_ADD", "register:40f0:8", ["const:be5b54:8", "const:4:8"]]
+ 00be5b54 ["CALL", null, ["callee:00c5fa90:8"]]
- 00be2218 bytes d6e70194
+ 00be5b54 bytes cfe70194
- 00be2238 ["INT_ADD", "register:40f0:8", ["const:be2238:8", "const:4:8"]]
- 00be2238 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be5b74 ["INT_ADD", "register:40f0:8", ["const:be5b74:8", "const:4:8"]]
+ 00be5b74 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00be2238 bytes 5ee80194
+ 00be5b74 bytes 57e80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2653745b878cd1a21e0cd13397d1d6e"></a>

### [`00be23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md) → [`00be5cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5cf4.md) _ZNK8firebase4auth4User8metadataEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 54.55% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be5d28",
      "incomplete_value": true,
      "site": "00be5d34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be23ec",
      "incomplete_value": true,
      "site": "00be23f8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be5d50",
      "incomplete_value": true,
      "site": "00be5d5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be2414",
      "incomplete_value": true,
      "site": "00be2420",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
    "ordinal": 3,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be5d68",
      "incomplete_value": true,
      "site": "00be5d70",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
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
      "00be5d28",
      "READ",
      [
        "storage",
        "011280e0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00be2414",
      "READ",
      [
        "storage",
        "01128150",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5d60",
      "READ",
      [
        "storage",
        "01128158",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be5d28",
      "READ",
      [
        "storage",
        "01156f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5d50",
      "READ",
      [
        "storage",
        "01156fc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be5d60",
      "READ",
      [
        "storage",
        "01156fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md#insn-00be23f8) · [`00be2420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md#insn-00be2420) · [`00be2434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md#insn-00be2434)
- 新版 [`00be5d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5cf4.md#insn-00be5d34) · [`00be5d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5cf4.md#insn-00be5d5c) · [`00be5d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5cf4.md#insn-00be5d70)

~~~diff
- 00be23f8 ["INT_ADD", "register:40f0:8", ["const:be23f8:8", "const:4:8"]]
- 00be23f8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00be5d34 ["INT_ADD", "register:40f0:8", ["const:be5d34:8", "const:4:8"]]
+ 00be5d34 ["CALL", null, ["callee:00499dd4:8"]]
- 00be23f8 bytes ebd5e297
+ 00be5d34 bytes 28d0e297
- 00be2420 ["INT_ADD", "register:40f0:8", ["const:be2420:8", "const:4:8"]]
- 00be2420 ["CALL", null, ["callee:00591b3c:8"]]
+ 00be5d5c ["INT_ADD", "register:40f0:8", ["const:be5d5c:8", "const:4:8"]]
+ 00be5d5c ["CALL", null, ["callee:00591b3c:8"]]
- 00be2420 bytes 3bb5e697
+ 00be5d5c bytes 78afe697
- 00be2434 ["INT_ADD", "register:40f0:8", ["const:be2434:8", "const:4:8"]]
- 00be2434 ["CALL", null, ["callee:00591b3c:8"]]
+ 00be5d70 ["INT_ADD", "register:40f0:8", ["const:be5d70:8", "const:4:8"]]
+ 00be5d70 ["CALL", null, ["callee:00591b3c:8"]]
- 00be2434 bytes 36b5e697
+ 00be5d70 bytes 73afe697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adaee43bdb083a4e305de077fc3ae074"></a>

### [`00be2544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md) → [`00be5e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5e80.md) _ZN8firebase4auth22AndroidWrappedUserInfoD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c627d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c627d0.md)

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
      "definition_site": "00be5e9c",
      "incomplete_value": true,
      "site": "00be5ea0",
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
      "definition_site": "00be2560",
      "incomplete_value": true,
      "site": "00be2564",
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
      "00be5e94",
      "READ",
      [
        "storage",
        "00c9cd90",
        null,
        "pointer"
      ]
    ],
    [
      "00be5ea0",
      "DATA",
      [
        "storage",
        "00c93c40",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00be5e94",
      "READ",
      [
        "storage",
        "00ca0ab0",
        null,
        "pointer"
      ]
    ],
    [
      "00be5ea0",
      "DATA",
      [
        "storage",
        "00c97960",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be2550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md#insn-00be2550) · [`00be2558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md#insn-00be2558) · [`00be256c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md#insn-00be256c)
- 新版 [`00be5e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5e80.md#insn-00be5e8c) · [`00be5e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5e80.md#insn-00be5e94) · [`00be5ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5e80.md#insn-00be5ea8)

~~~diff
- 00be2550 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00be5e8c ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00be2550 bytes c90500d0
+ 00be5e8c bytes c90500f0
- 00be2558 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
- 00be2558 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00be5e94 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ab0:8"]]
+ 00be5e94 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00be2558 bytes 29c946f9
+ 00be5e94 bytes 295945f9
- 00be256c ["INT_ADD", "register:40f0:8", ["const:be256c:8", "const:4:8"]]
- 00be256c ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00be5ea8 ["INT_ADD", "register:40f0:8", ["const:be5ea8:8", "const:4:8"]]
+ 00be5ea8 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00be256c bytes 91e70194
+ 00be5ea8 bytes 8ae70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cda925742112245018c3655a589e6044"></a>

### [`00be25c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md) → [`00be5efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5efc.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allo

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1c0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ae0.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 84.85% / 新版 84.85%

CFGの説明率　旧版 14.29% / 新版 10.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be261c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be5f58"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00be2614"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be261c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be5f68"
      ]
    ],
    [
      "unmatched:00be2624",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00be2690",
      "READ",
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
      "00be5f58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be5f68"
      ]
    ],
    [
      "00be5f60",
      "PARAM",
      [
        "storage",
        "002a7d93",
        null,
        "string"
      ]
    ],
    [
      "00be5fcc",
      "READ",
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

- 旧版 [`00be2614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md#insn-00be2614) · [`00be261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md#insn-00be261c) · [`00be2628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md#insn-00be2628)
- 新版 [`00be5f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be5/00be5efc.md#insn-00be5f64)

~~~diff
- 00be2614 ["COPY", "register:0:8", ["register:4040:8"]]
- 00be2614 ["INT_ADD", "register:40f0:8", ["const:be2614:8", "const:4:8"]]
- 00be2614 ["CALLIND", null, ["register:0:8"]]
- 00be2614 bytes 00013fd6
- 00be261c ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00be261c bytes 80000054
- 00be2628 ["INT_ADD", "register:40f0:8", ["const:be2628:8", "const:4:8"]]
- 00be2628 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be5f64 ["INT_ADD", "register:40f0:8", ["const:be5f64:8", "const:4:8"]]
+ 00be5f64 ["CALL", null, ["callee:00c5fc50:8"]]
- 00be2628 bytes 42e70194
+ 00be5f64 bytes 3be70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7a413a1be81450ea40615bbb35c7baf"></a>

### [`00be26c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md) → [`00be6004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6004.md) _ZN8firebase4auth14FutureCallbackINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvP7_JNIEnvP8_jobjectNS_4util12FutureR

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f050.md)
- 新版 呼出元 1件 [`00be3468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3468.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md) [`00c62970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62970.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be26fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00be6038"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00be26ec",
      "incomplete_value": true,
      "site": "00be2700",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:8:8"
              ],
              [
                "leaf",
                "const:80:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:34:8"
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
      "unmatched:00be26fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x4c]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00be6038",
      "WRITE",
      [
        "storage",
        "Stack[-0x4c]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be26fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md#insn-00be26fc) · [`00be2700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md#insn-00be2700)
- 新版 [`00be603c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6004.md#insn-00be603c) · [`00be6038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6004.md#insn-00be6038)

~~~diff
- 00be26fc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00be26fc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00be26fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:34:8"]]
- 00be26fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00be26fc bytes ffd30039
- 00be2700 ["INT_ADD", "register:40f0:8", ["const:be2700:8", "const:4:8"]]
- 00be2700 ["CALL", null, ["callee:00c62970:8"]]
+ 00be603c ["INT_ADD", "register:40f0:8", ["const:be603c:8", "const:4:8"]]
+ 00be603c ["CALL", null, ["callee:00c62970:8"]]
- 00be2700 bytes 54f20194
+ 00be603c bytes 4df20194
+ 00be6038 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00be6038 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00be6038 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:34:8"]]
+ 00be6038 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00be6038 bytes ffd30039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-451200d85566f8f64be2b8443dcd90c4"></a>

### [`00be279c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md) → [`00be60d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be60d8.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEZNS_4auth14Fut

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1b0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62ad0.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 91.03% / 新版 91.03%

CFGの説明率　旧版 41.67% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be2800"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be613c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00be27f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be2800",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be614c"
      ]
    ],
    [
      "unmatched:00be2808",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00be27f8",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be613c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be614c"
      ]
    ],
    [
      "00be6144",
      "PARAM",
      [
        "storage",
        "002a7d93",
        null,
        "string"
      ]
    ],
    [
      "00be6134",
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

- 旧版 [`00be27f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md#insn-00be27f8) · [`00be2800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md#insn-00be2800) · [`00be280c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md#insn-00be280c)
- 新版 [`00be6148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be60d8.md#insn-00be6148)

~~~diff
- 00be27f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00be27f8 ["INT_ADD", "register:40f0:8", ["const:be27f8:8", "const:4:8"]]
- 00be27f8 ["CALLIND", null, ["register:0:8"]]
- 00be27f8 bytes 00013fd6
- 00be2800 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 00be2800 bytes 80000054
- 00be280c ["INT_ADD", "register:40f0:8", ["const:be280c:8", "const:4:8"]]
- 00be280c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00be6148 ["INT_ADD", "register:40f0:8", ["const:be6148:8", "const:4:8"]]
+ 00be6148 ["CALL", null, ["callee:00c5fc50:8"]]
- 00be280c bytes c9e60194
+ 00be6148 bytes c2e60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75615c76e1cd53ce85b901d0c26d6c97"></a>

### [`00be28d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be28d4.md) → [`00be6210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6210.md) _ZN8firebase4auth17UserInfoInterfaceC2ERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1d0.md) · 呼出先 1件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)
- 新版 呼出元 1件 [`00c62af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62af0.md) · 呼出先 1件 [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be624c",
      "incomplete_value": true,
      "site": "00be624c",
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
      "definition_site": "00be2910",
      "incomplete_value": true,
      "site": "00be2910",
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
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00be294c",
      "incomplete_value": true,
      "site": "00be2950",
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
            "const:68:8"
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
    "new": null,
    "old": {
      "definition_site": "00be2948",
      "incomplete_value": true,
      "site": "00be2950",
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
            "const:68:8"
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
      "00be622c",
      "READ",
      [
        "storage",
        "00c9ccf8",
        null,
        "pointer"
      ]
    ],
    [
      "00be624c",
      "DATA",
      [
        "storage",
        "00c93ca8",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00be622c",
      "READ",
      [
        "storage",
        "00ca0a18",
        null,
        "pointer"
      ]
    ],
    [
      "00be624c",
      "DATA",
      [
        "storage",
        "00c979c8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be2950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be28d4.md#insn-00be2950) · [`00be2974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be28d4.md#insn-00be2974)
- 新版 [`00be628c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6210.md#insn-00be628c) · [`00be62b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6210.md#insn-00be62b0)

~~~diff
- 00be2950 ["INT_ADD", "register:40f0:8", ["const:be2950:8", "const:4:8"]]
- 00be2950 ["CALL", null, ["callee:00c60200:8"]]
+ 00be628c ["INT_ADD", "register:40f0:8", ["const:be628c:8", "const:4:8"]]
+ 00be628c ["CALL", null, ["callee:00c60200:8"]]
- 00be2950 bytes e4e70194
+ 00be628c bytes dde70194
- 00be2974 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00be2974 ["RETURN", null, ["register:0:8"]]
- 00be2974 bytes c0035fd6
+ 00be62b0 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00be62b0 ["RETURN", null, ["register:0:8"]]
+ 00be62b0 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-954aaa00da971a8cda786ace230c8b04"></a>

### [`00be2bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md) → [`00be6528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6528.md) _ZNK8firebase4auth4User18GetTokenLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be6558",
      "incomplete_value": true,
      "site": "00be6560",
      "value": [
        "live",
        "register:4098:8"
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
      "definition_site": "00be655c",
      "incomplete_value": false,
      "site": "00be6560",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "leaf",
            "const:0:4"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00be2c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md#insn-00be2c24) · [`00be2c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md#insn-00be2c0c) · [`00be2c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md#insn-00be2c18)
- 新版 [`00be6560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6528.md#insn-00be6560) · [`00be6548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6528.md#insn-00be6548) · [`00be6554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6528.md#insn-00be6554)

~~~diff
- 00be2c24 ["INT_ADD", "register:40f0:8", ["const:be2c24:8", "const:4:8"]]
- 00be2c24 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00be6560 ["INT_ADD", "register:40f0:8", ["const:be6560:8", "const:4:8"]]
+ 00be6560 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00be2c24 bytes dfe40194
+ 00be6560 bytes d8e40194
- 00be2c0c ["INT_ADD", "register:40f0:8", ["const:be2c0c:8", "const:4:8"]]
- 00be2c0c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be6548 ["INT_ADD", "register:40f0:8", ["const:be6548:8", "const:4:8"]]
+ 00be6548 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2c0c bytes 49e40194
+ 00be6548 bytes 42e40194
- 00be2c18 ["INT_ADD", "register:40f0:8", ["const:be2c18:8", "const:4:8"]]
- 00be2c18 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be6554 ["INT_ADD", "register:40f0:8", ["const:be6554:8", "const:4:8"]]
+ 00be6554 ["CALL", null, ["callee:00c5f660:8"]]
- 00be2c18 bytes 4ae40194
+ 00be6554 bytes 43e40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27cc31355267a3f2acadeadba0362b64"></a>

### [`00be2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md) → [`00be6888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6888.md) _ZNK8firebase4auth4User50SendEmailVerificationBeforeUpdatingEmailLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be68a4",
      "incomplete_value": true,
      "site": "00be68a8",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be2f68",
      "incomplete_value": true,
      "site": "00be2f6c",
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
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be68b0",
      "incomplete_value": true,
      "site": "00be68b4",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00be2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md#insn-00be2f6c) · [`00be2f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md#insn-00be2f78) · [`00be2f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md#insn-00be2f64)
- 新版 [`00be68a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6888.md#insn-00be68a8) · [`00be68b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6888.md#insn-00be68b4)

~~~diff
- 00be2f6c ["INT_ADD", "register:40f0:8", ["const:be2f6c:8", "const:4:8"]]
- 00be2f6c ["CALL", null, ["callee:00c5f650:8"]]
+ 00be68a8 ["INT_ADD", "register:40f0:8", ["const:be68a8:8", "const:4:8"]]
+ 00be68a8 ["CALL", null, ["callee:00c5f650:8"]]
- 00be2f6c bytes 71e30194
+ 00be68a8 bytes 6ae30194
- 00be2f78 ["INT_ADD", "register:40f0:8", ["const:be2f78:8", "const:4:8"]]
- 00be2f78 ["CALL", null, ["callee:00c5f660:8"]]
+ 00be68b4 ["INT_ADD", "register:40f0:8", ["const:be68b4:8", "const:4:8"]]
+ 00be68b4 ["CALL", null, ["callee:00c5f660:8"]]
- 00be2f78 bytes 72e30194
+ 00be68b4 bytes 6be30194
- 00be2f64 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00be2f64 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00be2f64 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00be2f64 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00be2f64 bytes b4620091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef2380bbac16856d585c4c0221d3784d"></a>

### [`00be3438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md) → [`00be6d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6d74.md) _ZN8firebase4auth17UserInfoInterfaceD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5eea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eea0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00c627c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c627c0.md) [`00c627d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c627d0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00be6d90",
      "incomplete_value": true,
      "site": "00be6d94",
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
      "definition_site": "00be3454",
      "incomplete_value": true,
      "site": "00be3458",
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
      "00be6d88",
      "READ",
      [
        "storage",
        "00c9ccf8",
        null,
        "pointer"
      ]
    ],
    [
      "00be6d94",
      "DATA",
      [
        "storage",
        "00c93ca8",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00be6d88",
      "READ",
      [
        "storage",
        "00ca0a18",
        null,
        "pointer"
      ]
    ],
    [
      "00be6d94",
      "DATA",
      [
        "storage",
        "00c979c8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be3444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md#insn-00be3444) · [`00be344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md#insn-00be344c) · [`00be3498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md#insn-00be3498)
- 新版 [`00be6d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6d74.md#insn-00be6d80) · [`00be6d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6d74.md#insn-00be6d88) · [`00be6dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be6/00be6d74.md#insn-00be6dd4)

~~~diff
- 00be3444 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00be6d80 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00be3444 bytes c90500b0
+ 00be6d80 bytes c90500d0
- 00be344c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cf8:8"]]
- 00be344c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00be6d88 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a18:8"]]
+ 00be6d88 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00be344c bytes 297d46f9
+ 00be6d88 bytes 290d45f9
- 00be3498 ["INT_ADD", "register:40f0:8", ["const:be3498:8", "const:4:8"]]
- 00be3498 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00be6dd4 ["INT_ADD", "register:40f0:8", ["const:be6dd4:8", "const:4:8"]]
+ 00be6dd4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00be3498 bytes 52d70194
+ 00be6dd4 bytes 4bd70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fee5b0439891ac5114af67360beb91f"></a>

### [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) → [`00be7d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7d04.md) FUN_00be7d04

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be43ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43ac.md) [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) · 呼出先 4件 [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) [`00beb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb0dc.md) [`00beb39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb39c.md) [`00beb4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb4c4.md)
- 新版 呼出元 2件 [`00be7ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7ce8.md) [`00be7d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7d04.md) · 呼出先 4件 [`00be7d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7d04.md) [`00beea18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bee/00beea18.md) [`00beecd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bee/00beecd8.md) [`00beee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bee/00beee00.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 99.12% / 新版 99.12%

CFGの説明率　旧版 92.24% / 新版 91.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_condition` 2件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be47f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be48f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be8130"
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
      "00be8090",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beb0dc"
      ]
    ],
    [
      "00be80a4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beb0dc"
      ]
    ],
    [
      "unmatched:00be47f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be8128"
      ]
    ]
  ],
  "added": [
    [
      "00be8090",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beea18"
      ]
    ],
    [
      "00be80a4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beea18"
      ]
    ],
    [
      "00be8130",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be8128"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be4754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md#insn-00be4754) · [`00be4768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md#insn-00be4768) · [`00be47f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md#insn-00be47f4)
- 新版 [`00be8090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7d04.md#insn-00be8090) · [`00be80a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be7/00be7d04.md#insn-00be80a4)

~~~diff
- 00be4754 ["INT_ADD", "register:40f0:8", ["const:be4754:8", "const:4:8"]]
- 00be4754 ["CALL", null, ["ram:beb0dc:8"]]
+ 00be8090 ["INT_ADD", "register:40f0:8", ["const:be8090:8", "const:4:8"]]
+ 00be8090 ["CALL", null, ["ram:beea18:8"]]
- 00be4754 bytes 621a0094
+ 00be8090 bytes 621a0094
- 00be4768 ["INT_ADD", "register:40f0:8", ["const:be4768:8", "const:4:8"]]
- 00be4768 ["CALL", null, ["ram:beb0dc:8"]]
+ 00be80a4 ["INT_ADD", "register:40f0:8", ["const:be80a4:8", "const:4:8"]]
+ 00be80a4 ["CALL", null, ["ram:beea18:8"]]
- 00be4768 bytes 5d1a0094
+ 00be80a4 bytes 5d1a0094
- 00be47f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00be47f4 ["CBRANCH", null, ["local:b90:8", "tmp:0:1"]]
- 00be47f4 bytes cbffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dd13db0284aa2e00c8017e7dd804dfa"></a>

### [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) → [`00be8b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b70.md) FUN_00be8b70

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be5214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5214.md) [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) · 呼出先 4件 [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) [`00bebe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00bebe94.md) [`00bec154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec154.md) [`00bec27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec27c.md)
- 新版 呼出元 2件 [`00be8b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b50.md) [`00be8b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b70.md) · 呼出先 4件 [`00be8b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b70.md) [`00bef7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00bef7d0.md) [`00befa90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00befa90.md) [`00befbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00befbb8.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 99.12% / 新版 99.12%

CFGの説明率　旧版 85.96% / 新版 86.70%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_condition` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be55b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be56a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be8ef4"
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
      "unmatched:00be55b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be8f20"
      ]
    ],
    [
      "00be8f00",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bebe94"
      ]
    ],
    [
      "00be8f14",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bebe94"
      ]
    ]
  ],
  "added": [
    [
      "00be8ef4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be8f20"
      ]
    ],
    [
      "00be8f00",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef7d0"
      ]
    ],
    [
      "00be8f14",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef7d0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be55b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md#insn-00be55b8) · [`00be55c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md#insn-00be55c4) · [`00be55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md#insn-00be55d8)
- 新版 [`00be8f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b70.md#insn-00be8f00) · [`00be8f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be8/00be8b70.md#insn-00be8f14)

~~~diff
- 00be55b8 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00be55b8 ["CBRANCH", null, ["local:b81:8", "tmp:0:1"]]
- 00be55b8 bytes 63010054
- 00be55c4 ["INT_ADD", "register:40f0:8", ["const:be55c4:8", "const:4:8"]]
- 00be55c4 ["CALL", null, ["ram:bebe94:8"]]
+ 00be8f00 ["INT_ADD", "register:40f0:8", ["const:be8f00:8", "const:4:8"]]
+ 00be8f00 ["CALL", null, ["ram:bef7d0:8"]]
- 00be55c4 bytes 341a0094
+ 00be8f00 bytes 341a0094
- 00be55d8 ["INT_ADD", "register:40f0:8", ["const:be55d8:8", "const:4:8"]]
- 00be55d8 ["CALL", null, ["ram:bebe94:8"]]
+ 00be8f14 ["INT_ADD", "register:40f0:8", ["const:be8f14:8", "const:4:8"]]
+ 00be8f14 ["CALL", null, ["ram:bef7d0:8"]]
- 00be55d8 bytes 2f1a0094
+ 00be8f14 bytes 2f1a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d365e9618abe038a931178138f6f75a"></a>

### [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) → [`00be92ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be92ac.md) FUN_00be92ac

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be5950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5950.md) [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) · 呼出先 4件 [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) [`00bec578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec578.md) [`00bec838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec838.md) [`00bec960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec960.md)
- 新版 呼出元 2件 [`00be928c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be928c.md) [`00be92ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be92ac.md) · 呼出先 4件 [`00be92ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be92ac.md) [`00befeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bef/00befeb4.md) [`00bf0174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0174.md) [`00bf029c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf029c.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 98.90% / 新版 98.90%

CFGの説明率　旧版 90.13% / 新版 89.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_condition` 2件, `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be5a8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be5be4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be5c0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be5a8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be9560"
      ]
    ],
    [
      "unmatched:00be5be4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be954c"
      ]
    ],
    [
      "unmatched:00be5c0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be967c"
      ]
    ]
  ],
  "added": [
    [
      "00be93c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be9560"
      ]
    ],
    [
      "00be9520",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be954c"
      ]
    ],
    [
      "00be9548",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be967c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be5a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md#insn-00be5a8c) · [`00be5be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md#insn-00be5be4) · [`00be5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md#insn-00be5c0c)

~~~diff
- 00be5a8c ["CBRANCH", null, ["local:b56:8", "register:102:1"]]
- 00be5a8c bytes c20c0054
- 00be5be4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00be5be4 ["CBRANCH", null, ["local:b54:8", "tmp:0:1"]]
- 00be5be4 bytes 63010054
- 00be5c0c ["CBRANCH", null, ["local:b81:8", "register:102:1"]]
- 00be5c0c bytes a2090054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fee44225279f00c61d6232f44ae81b07"></a>

### [`00be608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be608c.md) → [`00be99c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99c8.md) _ZNSt6__ndk16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`00c5be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be90.md) · 呼出先 1件 [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md)
- 新版 呼出元 1件 [`00c5f7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7b0.md) · 呼出先 1件 [`00be99e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be60a8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00be99e8"
      ]
    ]
  ],
  "added": [
    [
      "00be99e4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00be99e8"
      ]
    ]
  ]
}
~~~


<a id="compare-81311dd7f7501db05b6bd0ce3e55cbcc"></a>

### [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) → [`00be99e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md) FUN_00be99e8

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be608c.md) [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) · 呼出先 4件 [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) [`00becc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00becc5c.md) [`00becefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00becefc.md) [`00bed024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bed/00bed024.md)
- 新版 呼出元 2件 [`00be99c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99c8.md) [`00be99e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md) · 呼出先 4件 [`00be99e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md) [`00bf0598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0598.md) [`00bf0838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0838.md) [`00bf0960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0960.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.88% / 新版 98.88%

CFGの説明率　旧版 87.07% / 新版 84.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be6400"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be64cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00be9d3c"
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
      "unmatched:00be6400",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be9d18"
      ]
    ],
    [
      "00be9d78",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00becc5c"
      ]
    ],
    [
      "00be9d8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00becc5c"
      ]
    ]
  ],
  "added": [
    [
      "00be9d3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00be9d18"
      ]
    ],
    [
      "00be9d78",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bf0598"
      ]
    ],
    [
      "00be9d8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bf0598"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be6400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md#insn-00be6400) · [`00be643c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md#insn-00be643c) · [`00be6450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md#insn-00be6450)
- 新版 [`00be9d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md#insn-00be9d78) · [`00be9d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md#insn-00be9d8c)

~~~diff
- 00be6400 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00be6400 ["CBRANCH", null, ["local:b68:8", "tmp:0:1"]]
- 00be6400 bytes e3feff54
- 00be643c ["INT_ADD", "register:40f0:8", ["const:be643c:8", "const:4:8"]]
- 00be643c ["CALL", null, ["ram:becc5c:8"]]
+ 00be9d78 ["INT_ADD", "register:40f0:8", ["const:be9d78:8", "const:4:8"]]
+ 00be9d78 ["CALL", null, ["ram:bf0598:8"]]
- 00be643c bytes 081a0094
+ 00be9d78 bytes 081a0094
- 00be6450 ["INT_ADD", "register:40f0:8", ["const:be6450:8", "const:4:8"]]
- 00be6450 ["CALL", null, ["ram:becc5c:8"]]
+ 00be9d8c ["INT_ADD", "register:40f0:8", ["const:be9d8c:8", "const:4:8"]]
+ 00be9d8c ["CALL", null, ["ram:bf0598:8"]]
- 00be6450 bytes 031a0094
+ 00be9d8c bytes 031a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75240b53c9106c4ddc15c1aa4fd532b5"></a>

### [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) → [`00bec478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00bec478.md) FUN_00bec478

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be8b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b1c.md) [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) · 呼出先 4件 [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) [`00bef4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef4f4.md) [`00bef794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef794.md) [`00bef8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef8bc.md)
- 新版 呼出元 2件 [`00bec458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00bec458.md) [`00bec478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00bec478.md) · 呼出先 4件 [`00bec478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00bec478.md) [`00bf2e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf2/00bf2e30.md) [`00bf30d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf30d0.md) [`00bf31f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf31f8.md)

変更の種類 branch_condition_or_target, call, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 90.60% / 新版 90.60%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be8b40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be8b40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00be8b44"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be8b40",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be8b44",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00be8b48",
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
      "00bec47c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bec480",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bec484",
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

- 旧版 [`00be8b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md#insn-00be8b40) · [`00be8b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md#insn-00be8b44) · [`00be8b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md#insn-00be8b48)

~~~diff
- 00be8b40 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00be8b40 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00be8b40 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00be8b40 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00be8b40 bytes fd7bbba9
- 00be8b44 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00be8b44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c8:8"]]
- 00be8b44 bytes f90b00f9
- 00be8b48 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00be8b48 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00be8b48 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00be8b48 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00be8b48 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07ffdabb4af334b8e905f70a8c01a91e"></a>

### [`00be9234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9234.md) → [`00becb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb70.md) _ZNSt6__ndk16__sortIRNS_6__lessIddEEPdEEvT0_S5_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00becb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-9e2e23074f0660eafc925669f6606ecc"></a>

### [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) → [`00becb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md) FUN_00becb90

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be9234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9234.md) [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) · 呼出先 4件 [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) [`00befb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befb94.md) [`00befe34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befe34.md) [`00beff5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00beff5c.md)
- 新版 呼出元 2件 [`00becb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb70.md) [`00becb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md) · 呼出先 4件 [`00becb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md) [`00bf34d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf34d0.md) [`00bf3770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3770.md) [`00bf3898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3898.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 98.21% / 新版 98.21%

CFGの説明率　旧版 87.23% / 新版 86.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_condition` 4件, `unresolved_branch_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be9468"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be946c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00be9680"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00be946c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00becdd4"
      ]
    ],
    [
      "00becf20",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00befb94"
      ]
    ],
    [
      "00becf34",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00befb94"
      ]
    ]
  ],
  "added": [
    [
      "00becda8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00becdd4"
      ]
    ],
    [
      "00becf20",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bf34d0"
      ]
    ],
    [
      "00becf34",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bf34d0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be9468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md#insn-00be9468) · [`00be946c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md#insn-00be946c) · [`00be95e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md#insn-00be95e4)
- 新版 [`00becf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md#insn-00becf20)

~~~diff
- 00be9468 ["COPY", "register:100:1", ["const:0:1"]]
- 00be9468 ["COPY", "register:101:1", ["const:0:1"]]
- 00be9468 ["COPY", "register:102:1", ["const:1:1"]]
- 00be9468 ["COPY", "register:103:1", ["const:1:1"]]
- 00be9468 bytes 0020611e
- 00be946c ["BOOL_NEGATE", "tmp:0:1", ["register:100:1"]]
- 00be946c ["CBRANCH", null, ["local:b48:8", "tmp:0:1"]]
- 00be946c bytes 65010054
- 00be95e4 ["INT_ADD", "register:40f0:8", ["const:be95e4:8", "const:4:8"]]
- 00be95e4 ["CALL", null, ["ram:befb94:8"]]
+ 00becf20 ["INT_ADD", "register:40f0:8", ["const:becf20:8", "const:4:8"]]
+ 00becf20 ["CALL", null, ["ram:bf34d0:8"]]
- 00be95e4 bytes 6c190094
+ 00becf20 bytes 6c190094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc3c2202ba2ba0f1fcefdb5c952fa8a1"></a>

### [`00bed024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bed/00bed024.md) → [`00bf0960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0960.md) FUN_00bf0960

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00be99e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be9/00be99e8.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 91.25% / 新版 93.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bed02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bed/00bed024.md#insn-00bed02c) · [`00bed03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bed/00bed024.md#insn-00bed03c) · [`00bed058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bed/00bed024.md#insn-00bed058)
- 新版 [`00bf0968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0960.md#insn-00bf0968) · [`00bf0978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0960.md#insn-00bf0978) · [`00bf0994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf0/00bf0960.md#insn-00bf0994)

~~~diff
- 00bed02c ["CBRANCH", null, ["local:b37:8", "register:101:1"]]
+ 00bf0968 ["CBRANCH", null, ["local:b35:8", "register:101:1"]]
- 00bed02c bytes e00f0054
+ 00bf0968 bytes e00f0054
- 00bed03c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bed03c ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
+ 00bf0978 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00bf0978 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00bed03c bytes 0b070054
+ 00bf0978 bytes 0b070054
- 00bed058 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bed058 ["BOOL_OR", "tmp:1:1", ["register:101:1", "tmp:0:1"]]
- 00bed058 ["CBRANCH", null, ["local:b17:8", "tmp:1:1"]]
+ 00bf0994 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00bf0994 ["BOOL_OR", "tmp:1:1", ["register:101:1", "tmp:0:1"]]
+ 00bf0994 ["CBRANCH", null, ["local:b16:8", "tmp:1:1"]]
- 00bed058 bytes 2d060054
+ 00bf0994 bytes 2d060054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2286d0a45acb816ac9718d8d3bb8d0a2"></a>

### [`00bef794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef794.md) → [`00bf30d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf30d0.md) FUN_00bf30d0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) [`00bef4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef4f4.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00bec478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00bec478.md) [`00bf2e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf2/00bf2e30.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 97.30% / 新版 97.30%

CFGの説明率　旧版 87.50% / 新版 90.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件

アドレスに依存する影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bef7d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bef7d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bf3110"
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
      "unmatched:00bef7d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3150"
      ]
    ]
  ],
  "added": [
    [
      "00bf3114",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3150"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bef7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef794.md#insn-00bef7d4) · [`00bef7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef794.md#insn-00bef7d8)
- 新版 [`00bf3110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf30d0.md#insn-00bf3110)

~~~diff
- 00bef7d4 ["COPY", "register:100:1", ["const:0:1"]]
- 00bef7d4 ["COPY", "register:101:1", ["const:0:1"]]
- 00bef7d4 ["COPY", "register:102:1", ["const:1:1"]]
- 00bef7d4 ["COPY", "register:103:1", ["const:1:1"]]
- 00bef7d4 bytes 2020221e
- 00bef7d8 ["BOOL_NEGATE", "tmp:0:1", ["register:100:1"]]
- 00bef7d8 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00bef7d8 bytes e5010054
+ 00bf3110 ["COPY", "register:100:1", ["const:0:1"]]
+ 00bf3110 ["COPY", "register:101:1", ["const:0:1"]]
+ 00bf3110 ["COPY", "register:102:1", ["const:1:1"]]
+ 00bf3110 ["COPY", "register:103:1", ["const:1:1"]]
+ 00bf3110 bytes 2020221e
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa130bc8e417e1187c22643ce2a95630"></a>

### [`00bef8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef8bc.md) → [`00bf31f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf31f8.md) FUN_00bf31f8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00bec478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00bec478.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 87.36% / 新版 87.36%

CFGの説明率　旧版 64.84% / 新版 73.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

アドレスに依存する影響 `unresolved_branch_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bef964"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bef984"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00befa08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bef964",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3220"
      ]
    ],
    [
      "unmatched:00bef984",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3288"
      ]
    ],
    [
      "unmatched:00befa0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3358"
      ]
    ]
  ],
  "added": [
    [
      "00bf32a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3220"
      ]
    ],
    [
      "00bf32c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3288"
      ]
    ],
    [
      "00bf3348",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3358"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bef964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef8bc.md#insn-00bef964) · [`00bef984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef8bc.md#insn-00bef984) · [`00befa08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef8bc.md#insn-00befa08)

~~~diff
- 00bef964 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bef964 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bef964 bytes 0bfcff54
- 00bef984 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bef984 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00bef984 bytes 4afeff54
- 00befa08 ["COPY", "register:100:1", ["const:0:1"]]
- 00befa08 ["COPY", "register:101:1", ["const:0:1"]]
- 00befa08 ["COPY", "register:102:1", ["const:1:1"]]
- 00befa08 ["COPY", "register:103:1", ["const:1:1"]]
- 00befa08 bytes 2020221e
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b2b467c61b056df1734e833951584a3"></a>

### [`00befe34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befe34.md) → [`00bf3770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3770.md) FUN_00bf3770

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) [`00befb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befb94.md) · 呼出先 0件 
- 新版 呼出元 2件 [`00becb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bec/00becb90.md) [`00bf34d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf34d0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 87.84% / 新版 87.84%

CFGの説明率　旧版 77.42% / 新版 72.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 3件

アドレスに依存する影響 `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00beff38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00beff3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00beff50"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00befe50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf37c8"
      ]
    ],
    [
      "unmatched:00beff4c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3894"
      ]
    ]
  ],
  "added": [
    [
      "00bf378c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf37c8"
      ]
    ],
    [
      "00bf3888",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3894"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00befe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befe34.md#insn-00befe50) · [`00beff38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befe34.md#insn-00beff38) · [`00beff3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befe34.md#insn-00beff3c)

~~~diff
- 00befe50 ["BOOL_NEGATE", "tmp:0:1", ["register:100:1"]]
- 00befe50 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00befe50 bytes e5010054
- 00beff38 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00beff38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:8"]]
- 00beff38 bytes 200000fd
- 00beff3c ["COPY", "tmp:0:8", ["register:4010:8"]]
- 00beff3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:8"]]
- 00beff3c bytes 410000fd
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d03077b3feed04f17c2c786ddfc12913"></a>

### [`00bf0234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md) → [`00bf3b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3b70.md) FUN_00bf3b70

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) · 呼出先 2件 [`00bf0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md) [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)
- 新版 呼出元 1件 [`00bed2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed2a8.md) · 呼出先 2件 [`00bf3f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3f8c.md) [`00c58018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58018.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 94.30% / 新版 94.30%

CFGの説明率　旧版 52.81% / 新版 51.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_condition` 5件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0410"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0414"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf0470"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf02a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3c14"
      ]
    ],
    [
      "00bf3c2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bf03e8"
      ]
    ],
    [
      "unmatched:00bf03e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3e90"
      ]
    ]
  ],
  "added": [
    [
      "00bf3be4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3c14"
      ]
    ],
    [
      "00bf3c2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3d24"
      ]
    ],
    [
      "00bf3d1c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bf3e90"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf02a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md#insn-00bf02a8) · [`00bf02d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md#insn-00bf02d0) · [`00bf03e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md#insn-00bf03e0)
- 新版 [`00bf3c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf3/00bf3b70.md#insn-00bf3c0c)

~~~diff
- 00bf02a8 ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
- 00bf02a8 bytes 80010054
- 00bf02d0 ["INT_ADD", "register:40f0:8", ["const:bf02d0:8", "const:4:8"]]
- 00bf02d0 ["CALL", null, ["callee:00bf3f8c:8"]]
+ 00bf3c0c ["INT_ADD", "register:40f0:8", ["const:bf3c0c:8", "const:4:8"]]
+ 00bf3c0c ["CALL", null, ["callee:00bf3f8c:8"]]
- 00bf02d0 bytes e0000094
+ 00bf3c0c bytes e0000094
- 00bf03e0 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00bf03e0 ["CBRANCH", null, ["local:b41:8", "tmp:0:1"]]
- 00bf03e0 bytes ab0b0054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14dcc4c9a36de5e7ffeda771f5db4923"></a>

### [`00bf08a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md) → [`00bf41e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf41e4.md) FUN_00bf41e4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) · 呼出先 1件 [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)
- 新版 呼出元 1件 [`00bed2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bed/00bed2a8.md) · 呼出先 1件 [`00c58018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58018.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.83% / 新版 90.83%

CFGの説明率　旧版 72.62% / 新版 80.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf08b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf08b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf08b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf08b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bf08b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bf08b8",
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
      "00bf41ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bf41f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bf41f4",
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

- 旧版 [`00bf08b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md#insn-00bf08b0) · [`00bf08b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md#insn-00bf08b4) · [`00bf08b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md#insn-00bf08b8)

~~~diff
- 00bf08b0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bf08b0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bf08b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bf08b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bf08b0 bytes fd7b04a9
- 00bf08b4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00bf08b4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00bf08b4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00bf08b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bf08b4 bytes fc6f05a9
- 00bf08b8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bf08b8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bf08b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00bf08b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bf08b8 bytes fa6706a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a75b526c7422ad8c8a41469312bf02d1"></a>

### [`00bf0c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md) → [`00bf45a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf45a4.md) _ZNSt6__ndk16chrono12system_clock3nowEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) · 呼出先 3件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)
- 新版 呼出元 1件 [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md) · 呼出先 3件 [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5e350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf4610",
      "incomplete_value": false,
      "site": "00bf4614",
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
            "const:78c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf0cd4",
      "incomplete_value": false,
      "site": "00bf0cd8",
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
            "const:9cd:8"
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
      "00bf4610",
      "PARAM",
      [
        "storage",
        "002b49cd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf4610",
      "PARAM",
      [
        "storage",
        "002b578c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md#insn-00bf0cd8) · [`00bf0c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md#insn-00bf0c80) · [`00bf0cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md#insn-00bf0cc8)
- 新版 [`00bf4614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf45a4.md#insn-00bf4614) · [`00bf45bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf45a4.md#insn-00bf45bc) · [`00bf4604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf45a4.md#insn-00bf4604)

~~~diff
- 00bf0cd8 ["INT_ADD", "register:40f0:8", ["const:bf0cd8:8", "const:4:8"]]
- 00bf0cd8 ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bf4614 ["INT_ADD", "register:40f0:8", ["const:bf4614:8", "const:4:8"]]
+ 00bf4614 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bf0cd8 bytes dea10194
+ 00bf4614 bytes d7a10194
- 00bf0c80 ["INT_ADD", "register:40f0:8", ["const:bf0c80:8", "const:4:8"]]
- 00bf0c80 ["CALL", null, ["callee:00c5e350:8"]]
+ 00bf45bc ["INT_ADD", "register:40f0:8", ["const:bf45bc:8", "const:4:8"]]
+ 00bf45bc ["CALL", null, ["callee:00c5e350:8"]]
- 00bf0c80 bytes 6ca70194
+ 00bf45bc bytes 65a70194
- 00bf0cc8 ["INT_ADD", "register:40f0:8", ["const:bf0cc8:8", "const:4:8"]]
- 00bf0cc8 ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf4604 ["INT_ADD", "register:40f0:8", ["const:bf4604:8", "const:4:8"]]
+ 00bf4604 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf0cc8 bytes caa10194
+ 00bf4604 bytes c3a10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b9893d49b457bfccc9445377cb438cd"></a>

### [`00bf0d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md) → [`00bf4658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4658.md) _ZNSt6__ndk16chrono12steady_clock3nowEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c591f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591f0.md) · 呼出先 3件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)
- 新版 呼出元 1件 [`00c5cb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb10.md) · 呼出先 3件 [`00c5cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd10.md) [`00c5cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd70.md) [`00c5e350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf46a4",
      "incomplete_value": false,
      "site": "00bf46a8",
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
            "const:e2d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf0d68",
      "incomplete_value": false,
      "site": "00bf0d6c",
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
            "const:183:8"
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
      "00bf46a4",
      "PARAM",
      [
        "storage",
        "002a5183",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf46a4",
      "PARAM",
      [
        "storage",
        "002a5e2d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md#insn-00bf0d6c) · [`00bf0d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md#insn-00bf0d34) · [`00bf0d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md#insn-00bf0d5c)
- 新版 [`00bf46a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4658.md#insn-00bf46a8) · [`00bf4670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4658.md#insn-00bf4670) · [`00bf4698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4658.md#insn-00bf4698)

~~~diff
- 00bf0d6c ["INT_ADD", "register:40f0:8", ["const:bf0d6c:8", "const:4:8"]]
- 00bf0d6c ["CALL", null, ["callee:00c5cd70:8"]]
+ 00bf46a8 ["INT_ADD", "register:40f0:8", ["const:bf46a8:8", "const:4:8"]]
+ 00bf46a8 ["CALL", null, ["callee:00c5cd70:8"]]
- 00bf0d6c bytes b9a10194
+ 00bf46a8 bytes b2a10194
- 00bf0d34 ["INT_ADD", "register:40f0:8", ["const:bf0d34:8", "const:4:8"]]
- 00bf0d34 ["CALL", null, ["callee:00c5e350:8"]]
+ 00bf4670 ["INT_ADD", "register:40f0:8", ["const:bf4670:8", "const:4:8"]]
+ 00bf4670 ["CALL", null, ["callee:00c5e350:8"]]
- 00bf0d34 bytes 3fa70194
+ 00bf4670 bytes 38a70194
- 00bf0d5c ["INT_ADD", "register:40f0:8", ["const:bf0d5c:8", "const:4:8"]]
- 00bf0d5c ["CALL", null, ["callee:00c5cd10:8"]]
+ 00bf4698 ["INT_ADD", "register:40f0:8", ["const:bf4698:8", "const:4:8"]]
+ 00bf4698 ["CALL", null, ["callee:00c5cd10:8"]]
- 00bf0d5c bytes a5a10194
+ 00bf4698 bytes 9ea10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0689b7ed9b31e7e5346421760479506"></a>

### [`00bf0e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md) → [`00bf475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf475c.md) _ZNSt16nested_exceptionC2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f270.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf4778",
      "incomplete_value": true,
      "site": "00bf477c",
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
      "definition_site": "00bf0e3c",
      "incomplete_value": true,
      "site": "00bf0e40",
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
      "00bf4774",
      "READ",
      [
        "storage",
        "00c9cda0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf477c",
      "DATA",
      [
        "storage",
        "00c93d08",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00bf4774",
      "READ",
      [
        "storage",
        "00ca0ac0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf477c",
      "DATA",
      [
        "storage",
        "00c97a28",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md#insn-00bf0e30) · [`00bf0e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md#insn-00bf0e38) · [`00bf0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md#insn-00bf0e44)
- 新版 [`00bf476c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf475c.md#insn-00bf476c) · [`00bf4774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf475c.md#insn-00bf4774) · [`00bf4780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf475c.md#insn-00bf4780)

~~~diff
- 00bf0e30 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bf476c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bf0e30 bytes 68050090
+ 00bf476c bytes 68050090
- 00bf0e38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:da0:8"]]
- 00bf0e38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf4774 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ac0:8"]]
+ 00bf4774 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf0e38 bytes 08d146f9
+ 00bf4774 bytes 086145f9
- 00bf0e44 ["INT_ADD", "register:40f0:8", ["const:bf0e44:8", "const:4:8"]]
- 00bf0e44 ["CALL", null, ["callee:00c62b90:8"]]
+ 00bf4780 ["INT_ADD", "register:40f0:8", ["const:bf4780:8", "const:4:8"]]
+ 00bf4780 ["CALL", null, ["callee:00c62b90:8"]]
- 00bf0e44 bytes 0bb90194
+ 00bf4780 bytes 04b90194
~~~


<a id="compare-a9a4f9b514896a48c8d9e3c29591dca8"></a>

### [`00bf0f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md) → [`00bf4878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4878.md) _ZNSt6__ndk112__next_primeEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb50.md) · 呼出先 1件 [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md)
- 新版 呼出元 1件 [`00c5f470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f470.md) · 呼出先 1件 [`00bf4f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf4/00bf4f98.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.20% / 新版 93.20%

CFGの説明率　旧版 60.83% / 新版 58.93%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf1034"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf10c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf10c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf48a8",
      "READ",
      [
        "storage",
        "003103a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00bf48a8",
      "READ",
      [
        "storage",
        "00310378",
        null,
        "undefined4"
      ]
    ],
    [
      "00bf48bc",
      "READ",
      [
        "storage",
        "00310348",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00bf48a8",
      "READ",
      [
        "storage",
        "00311900",
        null,
        "undefined4"
      ]
    ],
    [
      "00bf48a8",
      "READ",
      [
        "storage",
        "003118d0",
        null,
        "undefined4"
      ]
    ],
    [
      "00bf48bc",
      "READ",
      [
        "storage",
        "003118a0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md#insn-00bf1034) · [`00bf10c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md#insn-00bf10c0) · [`00bf10c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md#insn-00bf10c8)

~~~diff
- 00bf1034 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bf1034 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00bf1034 bytes e1feff54
- 00bf10c0 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00bf10c0 ["INT_EQUAL", "tmp:1:1", ["register:4078:8", "const:0:8"]]
- 00bf10c0 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 00bf10c0 ["INT_DIV", "tmp:0:8", ["register:4000:8", "register:4078:8"]]
- 00bf10c0 bytes 1008cf9a
- 00bf10c8 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00bf10c8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bf10c8 bytes e3f5ff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ec058721a52c245f196a42851a2bc0e"></a>

### [`00bf16f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16f0.md) → [`00bf502c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf502c.md) _ZNSt6__ndk112bad_weak_ptrD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bac0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3e0.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16f0.md#insn-00bf1704)
- 新版 [`00bf5040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf502c.md#insn-00bf5040)

~~~diff
- 00bf1704 ["INT_ADD", "register:40f0:8", ["const:bf1704:8", "const:4:8"]]
- 00bf1704 ["CALL", null, ["callee:00c5f3e0:8"]]
+ 00bf5040 ["INT_ADD", "register:40f0:8", ["const:bf5040:8", "const:4:8"]]
+ 00bf5040 ["CALL", null, ["callee:00c5f3e0:8"]]
- 00bf1704 bytes efa80194
+ 00bf5040 bytes e8a80194
~~~


<a id="compare-6a9faea4209b5a1189279b9cbc7f5efa"></a>

### [`00bf171c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf171c.md) → [`00bf5058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5058.md) _ZNKSt6__ndk112bad_weak_ptr4whatEv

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
      "definition_site": "00bf5060",
      "incomplete_value": false,
      "site": "00bf5064",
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
            "const:e05:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf1724",
      "incomplete_value": false,
      "site": "00bf1728",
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
            "const:f2:8"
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
      "00bf5060",
      "DATA",
      [
        "storage",
        "002bb0f2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf5060",
      "DATA",
      [
        "storage",
        "002bbe05",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf171c.md#insn-00bf1724)
- 新版 [`00bf5060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5058.md#insn-00bf5060)

~~~diff
- 00bf1724 ["COPY", "tmp:0:8", ["const:f2:8"]]
- 00bf1724 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf1724 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf1724 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf5060 ["COPY", "tmp:0:8", ["const:e05:8"]]
+ 00bf5060 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf5060 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf5060 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf1724 bytes 00c80391
+ 00bf5060 bytes 00143891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-480abaa4534e3fc0e43855f7c350d45c"></a>

### [`00bf1744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1744.md) → [`00bf5080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5080.md) _ZNSt6__ndk114__shared_count12__add_sharedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bf1754",
      "incomplete_value": false,
      "site": "00bf1758",
      "value": [
        "leaf",
        "const:1:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bf1750",
      "incomplete_value": true,
      "site": "00bf1758",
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
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1744.md#insn-00bf1758)
- 新版 [`00bf5094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5080.md#insn-00bf5094)

~~~diff
- 00bf1758 ["INT_ADD", "register:40f0:8", ["const:bf1758:8", "const:4:8"]]
- 00bf1758 ["CALL", null, ["callee:00c58920:8"]]
+ 00bf5094 ["INT_ADD", "register:40f0:8", ["const:bf5094:8", "const:4:8"]]
+ 00bf5094 ["CALL", null, ["callee:00c58920:8"]]
- 00bf1758 bytes 268e0194
+ 00bf5094 bytes 238e0194
~~~


<a id="compare-1f99c290a0e81dfbce239be5c73ffe10"></a>

### [`00bf1768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1768.md) → [`00bf50a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf50a4.md) _ZNSt6__ndk114__shared_count16__release_sharedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_call_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00bf179c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00bf50d8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bf50e0",
      "incomplete_value": true,
      "site": "00bf50f0",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
              [
                "leaf",
                "const:0:8"
              ]
            ]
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


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bf179c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bf50d8",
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

- 旧版 [`00bf179c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1768.md#insn-00bf179c) · [`00bf1784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1768.md#insn-00bf1784)
- 新版 [`00bf50d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf50a4.md#insn-00bf50d8) · [`00bf50c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf50a4.md#insn-00bf50c0)

~~~diff
- 00bf179c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bf179c ["INT_ADD", "register:40f0:8", ["const:bf179c:8", "const:4:8"]]
- 00bf179c ["CALLIND", null, ["register:0:8"]]
- 00bf179c bytes 00013fd6
+ 00bf50d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bf50d8 ["INT_ADD", "register:40f0:8", ["const:bf50d8:8", "const:4:8"]]
+ 00bf50d8 ["CALLIND", null, ["register:0:8"]]
+ 00bf50d8 bytes 00013fd6
- 00bf1784 ["INT_ADD", "register:40f0:8", ["const:bf1784:8", "const:4:8"]]
- 00bf1784 ["CALL", null, ["callee:00c58950:8"]]
+ 00bf50c0 ["INT_ADD", "register:40f0:8", ["const:bf50c0:8", "const:4:8"]]
+ 00bf50c0 ["CALL", null, ["callee:00c58950:8"]]
- 00bf1784 bytes 278e0194
+ 00bf50c0 bytes 248e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f545a345f549f6d68f5619a35986c0c"></a>

### [`00bf17b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17b8.md) → [`00bf50f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf50f4.md) _ZNSt6__ndk119__shared_weak_count12__add_sharedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bf17c4",
      "incomplete_value": true,
      "site": "00bf17cc",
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
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bf17cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17b8.md#insn-00bf17cc)
- 新版 [`00bf5108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf50f4.md#insn-00bf5108)

~~~diff
- 00bf17cc ["INT_ADD", "register:40f0:8", ["const:bf17cc:8", "const:4:8"]]
- 00bf17cc ["CALL", null, ["callee:00c58920:8"]]
+ 00bf5108 ["INT_ADD", "register:40f0:8", ["const:bf5108:8", "const:4:8"]]
+ 00bf5108 ["CALL", null, ["callee:00c58920:8"]]
- 00bf17cc bytes 098e0194
+ 00bf5108 bytes 068e0194
~~~


<a id="compare-b6da0b684e2f16eae56f2304e8d7711d"></a>

### [`00bf1a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md) → [`00bf5368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5368.md) _ZSt17__throw_bad_allocv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md) · 呼出先 4件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md)
- 新版 呼出元 1件 [`00c62bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bd0.md) · 呼出先 4件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d690.md)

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
      "definition_site": "00bf5394",
      "incomplete_value": true,
      "site": "00bf539c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bf1a58",
      "incomplete_value": true,
      "site": "00bf1a60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf5398",
      "incomplete_value": true,
      "site": "00bf539c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bf1a5c",
      "incomplete_value": true,
      "site": "00bf1a60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bf5394",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00bf5394",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf5398",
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
      "00bf5394",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "00bf5394",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf5398",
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

- 旧版 [`00bf1a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md#insn-00bf1a60) · [`00bf1a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md#insn-00bf1a40) · [`00bf1a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md#insn-00bf1a48)
- 新版 [`00bf539c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5368.md#insn-00bf539c) · [`00bf537c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5368.md#insn-00bf537c) · [`00bf5384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5368.md#insn-00bf5384)

~~~diff
- 00bf1a60 ["INT_ADD", "register:40f0:8", ["const:bf1a60:8", "const:4:8"]]
- 00bf1a60 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00bf539c ["INT_ADD", "register:40f0:8", ["const:bf539c:8", "const:4:8"]]
+ 00bf539c ["CALL", null, ["callee:00c5cb60:8"]]
- 00bf1a60 bytes f89d0194
+ 00bf539c bytes f19d0194
- 00bf1a40 ["INT_ADD", "register:40f0:8", ["const:bf1a40:8", "const:4:8"]]
- 00bf1a40 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00bf537c ["INT_ADD", "register:40f0:8", ["const:bf537c:8", "const:4:8"]]
+ 00bf537c ["CALL", null, ["callee:00c5cb40:8"]]
- 00bf1a40 bytes f89d0194
+ 00bf537c bytes f19d0194
- 00bf1a48 ["INT_ADD", "register:40f0:8", ["const:bf1a48:8", "const:4:8"]]
- 00bf1a48 ["CALL", null, ["callee:00c5d690:8"]]
+ 00bf5384 ["INT_ADD", "register:40f0:8", ["const:bf5384:8", "const:4:8"]]
+ 00bf5384 ["CALL", null, ["callee:00c5d690:8"]]
- 00bf1a48 bytes caa00194
+ 00bf5384 bytes c3a00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c92b197ee191cd8d7b26f84020e02b0a"></a>

### [`00bf1a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md) → [`00bf53a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf53a0.md) _ZNSt11logic_errorC2ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2c0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c62be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62be0.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf53c0",
      "incomplete_value": true,
      "site": "00bf53c4",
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
      "definition_site": "00bf1a84",
      "incomplete_value": true,
      "site": "00bf1a88",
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
      "00bf53bc",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf53c4",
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
      "00bf53bc",
      "READ",
      [
        "storage",
        "00ca0ae0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf53c4",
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

- 旧版 [`00bf1a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md#insn-00bf1a78) · [`00bf1a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md#insn-00bf1a80) · [`00bf1aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md#insn-00bf1aa0)
- 新版 [`00bf53b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf53a0.md#insn-00bf53b4) · [`00bf53bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf53a0.md#insn-00bf53bc) · [`00bf53dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf53a0.md#insn-00bf53dc)

~~~diff
- 00bf1a78 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bf53b4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bf1a78 bytes 480500f0
+ 00bf53b4 bytes 480500f0
- 00bf1a80 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
- 00bf1a80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf53bc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae0:8"]]
+ 00bf53bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf1a80 bytes 08e146f9
+ 00bf53bc bytes 087145f9
- 00bf1aa0 ["INT_ADD", "register:40f0:8", ["const:bf1aa0:8", "const:4:8"]]
- 00bf1aa0 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf53dc ["INT_ADD", "register:40f0:8", ["const:bf53dc:8", "const:4:8"]]
+ 00bf53dc ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf1aa0 bytes 1c9e0194
+ 00bf53dc bytes 159e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2e3e962a4842fd80901c4055672aa3c"></a>

### [`00bf1af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md) → [`00bf5434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5434.md) _ZNSt11logic_errorC1EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59260.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5cb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb80.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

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
      "definition_site": "00bf5458",
      "incomplete_value": true,
      "site": "00bf545c",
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
      "definition_site": "00bf1b1c",
      "incomplete_value": true,
      "site": "00bf1b20",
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
      "00bf5454",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf545c",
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
      "00bf5454",
      "READ",
      [
        "storage",
        "00ca0ae0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf545c",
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

- 旧版 [`00bf1b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md#insn-00bf1b0c) · [`00bf1b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md#insn-00bf1b18) · [`00bf1b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md#insn-00bf1b28)
- 新版 [`00bf5448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5434.md#insn-00bf5448) · [`00bf5454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5434.md#insn-00bf5454) · [`00bf5464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5434.md#insn-00bf5464)

~~~diff
- 00bf1b0c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00bf5448 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00bf1b0c bytes 480500f0
+ 00bf5448 bytes 480500f0
- 00bf1b18 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
- 00bf1b18 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf5454 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae0:8"]]
+ 00bf5454 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf1b18 bytes 08e146f9
+ 00bf5454 bytes 087145f9
- 00bf1b28 ["INT_ADD", "register:40f0:8", ["const:bf1b28:8", "const:4:8"]]
- 00bf1b28 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bf5464 ["INT_ADD", "register:40f0:8", ["const:bf5464:8", "const:4:8"]]
+ 00bf5464 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bf1b28 bytes fa9d0194
+ 00bf5464 bytes f39d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

